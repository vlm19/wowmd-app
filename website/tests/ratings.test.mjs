import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

// The deployed handler runs unchanged against real SQLite, including its atomic
// insert, constraints, deduplication and rate-limit query (D1's SQL dialect).
const source = readFileSync(new URL("../functions/api/ratings.js", import.meta.url), "utf8");
const { onRequestPost, onRequest } = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
const payload = (overrides = {}) => ({ id: crypto.randomUUID(), rating: "good", locale: "zh", surface: "app", page: "/app/reader", ...overrides });
const setup = () => {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../migrations/0001_tool_ratings.sql", import.meta.url), "utf8"));
  const env = { DB: { prepare(sql) {
    const statement = db.prepare(sql);
    return { bind(...args) { return {
      async run() { return { meta: statement.run(...args) }; },
      async first() { return statement.get(...args); }
    }; } };
  } } };
  const send = (body, headers = {}, raw = false) => onRequestPost({ env,
    request: new Request("https://wowmd.app/api/ratings", { method: "POST",
      headers: { "content-type": "application/json", origin: "https://wowmd.app", ...headers },
      body: raw ? body : JSON.stringify(body) }) });
  return { db, env, send };
};

test("stores both choices and deduplicates the same submission ID", async () => {
  const { db, send } = setup();
  try {
    const first = payload();
    assert.equal((await send(first)).status, 200);
    assert.equal((await send(first)).status, 200);
    assert.equal((await send(payload({ rating: "not_so_good" }))).status, 200);
    const rows = db.prepare("SELECT * FROM tool_ratings").all();
    assert.equal(rows.length, 2);
    assert.deepEqual(rows.map((r) => r.rating), ["good", "not_so_good"]);
    assert.equal(rows[0].page, "/app/reader");
    assert.equal(rows[0].ip_hash, null);
    assert.ok(!Number.isNaN(Date.parse(rows[0].created_at)));
  } finally { db.close(); }
});

test("rejects malformed, oversized, foreign-origin and unsupported submissions", async () => {
  const { db, send } = setup();
  try {
    for (const body of [null, [], {}, payload({ rating: "bad" }), payload({ locale: "xx" }),
      payload({ surface: "unknown" }), payload({ id: "no" }), payload({ page: "/app?document=secret" })]) {
      assert.equal((await send(body)).status, 400);
    }
    assert.equal((await send("{", {}, true)).status, 400);
    assert.equal((await send("x".repeat(1025), {}, true)).status, 413);
    assert.equal((await send(payload(), { origin: "https://example.com" })).status, 403);
    assert.equal((await send(payload(), { "sec-fetch-site": "cross-site" })).status, 403);
    assert.equal((await send(payload(), { "content-type": "text/plain" })).status, 415);
    assert.equal(onRequest().status, 405);
    assert.equal(db.prepare("SELECT COUNT(*) AS count FROM tool_ratings").get().count, 0);
  } finally { db.close(); }
});

test("limits new submissions and still acknowledges an already stored retry", async () => {
  const { db, send } = setup();
  try {
    const headers = { "cf-connecting-ip": "192.0.2.12" };
    const first = payload();
    assert.equal((await send(first, headers)).status, 200);
    for (let i = 0; i < 4; i++) assert.equal((await send(payload(), headers)).status, 200);
    assert.equal((await send(payload(), headers)).status, 429);
    assert.equal((await send(first, headers)).status, 200);
    const rows = db.prepare("SELECT ip_hash FROM tool_ratings").all();
    assert.equal(rows.length, 5);
    assert.match(rows[0].ip_hash, /^[a-f0-9]{64}$/);
    assert.notEqual(rows[0].ip_hash, headers["cf-connecting-ip"]);
  } finally { db.close(); }
});

test("returns a retryable error when the binding or database is unavailable", async () => {
  const { db, env, send } = setup();
  db.close();
  assert.equal((await send(payload())).status, 503);
  delete env.DB;
  assert.equal((await send(payload())).status, 503);
});
