import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("../functions/api/feedback.js", import.meta.url), "utf8");
const { onRequestPost, onRequest } = await import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);

const feedbackPayload = (overrides = {}) => ({
  type: "feedback",
  message: "Helpful Markdown review workflow.",
  email: "user@example.com",
  locale: "en",
  source: "support_page",
  pageUrl: "https://wowmd.app/support",
  ...overrides
});

const setup = () => {
  const db = new DatabaseSync(":memory:");
  db.exec(readFileSync(new URL("../schema.sql", import.meta.url), "utf8"));
  const env = {
    DB: {
      prepare(sql) {
        const statement = db.prepare(sql);
        return {
          bind(...args) {
            return {
              async run() { return { meta: statement.run(...args) }; },
              async first() { return statement.get(...args); }
            };
          }
        };
      }
    }
  };
  const send = (body, headers = {}, raw = false) =>
    onRequestPost({
      env,
      request: new Request("https://wowmd.app/api/feedback", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          origin: "https://wowmd.app",
          ...headers
        },
        body: raw ? body : JSON.stringify(body)
      })
    });
  return { db, env, send };
};

test("accepts valid feedback and silently drops honeypot submissions", async () => {
  const { db, send } = setup();
  try {
    assert.equal((await send(feedbackPayload())).status, 200);
    assert.equal((await send(feedbackPayload({ company: "bot-corp" }))).status, 200);
    const rows = db.prepare("SELECT * FROM feedback_entries").all();
    assert.equal(rows.length, 1);
    assert.equal(rows[0].user_agent, null);
    assert.equal(rows[0].page_url, "https://wowmd.app/support");
  } finally {
    db.close();
  }
});

test("rejects null, array, oversized, cross-origin, and non-JSON requests", async () => {
  const { db, send } = setup();
  try {
    for (const body of [null, [], {}, feedbackPayload({ type: "unknown" }), feedbackPayload({ message: "" })]) {
      assert.equal((await send(body)).status, 400);
    }
    assert.equal((await send("{", {}, true)).status, 400);
    assert.equal((await send("x".repeat(4097), {}, true)).status, 413);
    assert.equal((await send(feedbackPayload(), { origin: "https://evil.example" })).status, 403);
    assert.equal((await send(feedbackPayload(), { "sec-fetch-site": "cross-site" })).status, 403);
    assert.equal((await send(feedbackPayload(), { "content-type": "text/plain" })).status, 415);
    assert.equal(onRequest().status, 405);
    assert.equal(db.prepare("SELECT COUNT(*) AS count FROM feedback_entries").get().count, 0);
  } finally {
    db.close();
  }
});

test("enforces IP rate limit even when User-Agent changes on every request", async () => {
  const { db, send } = setup();
  try {
    for (let i = 0; i < 5; i++) {
      const res = await send(feedbackPayload({ message: `msg ${i}` }), {
        "cf-connecting-ip": "198.51.100.7",
        "user-agent": `RotatingBot/${i}.0`
      });
      assert.equal(res.status, 200);
    }
    const blocked = await send(feedbackPayload({ message: "msg 6" }), {
      "cf-connecting-ip": "198.51.100.7",
      "user-agent": "BrandNewAgent/99.0"
    });
    assert.equal(blocked.status, 429);
    assert.equal(db.prepare("SELECT COUNT(*) AS count FROM feedback_entries").get().count, 5);
  } finally {
    db.close();
  }
});

test("sanitizes non-http pageUrl values and returns 503 when DB is unavailable", async () => {
  const { db, env, send } = setup();
  const res = await send(feedbackPayload({ pageUrl: "javascript:alert(1)" }));
  assert.equal(res.status, 200);
  const row = db.prepare("SELECT page_url FROM feedback_entries").get();
  assert.equal(row.page_url, "");

  db.close();
  assert.equal((await send(feedbackPayload())).status, 503);
  delete env.DB;
  assert.equal((await send(feedbackPayload())).status, 503);
});
