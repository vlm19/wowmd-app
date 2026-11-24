const locales = new Set(["en", "zh", "ja", "ko", "de", "fr"]);
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const json = (body, status = 200) => Response.json(body, {
  status,
  headers: { "cache-control": "no-store" }
});

export async function onRequestPost({ request, env }) {
  const origin = new URL(request.url).origin;
  if ((request.headers.get("origin") && request.headers.get("origin") !== origin)
    || request.headers.get("sec-fetch-site") === "cross-site") {
    return json({ ok: false, error: "invalid_origin" }, 403);
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return json({ ok: false, error: "invalid_content_type" }, 415);
  }

  // Read at most 1 KiB, including requests without a Content-Length header.
  const reader = request.body?.getReader();
  let body;
  try {
    let size = 0;
    const chunks = [];
    if (!reader) return json({ ok: false, error: "invalid_json" }, 400);
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 1024) {
        await reader.cancel();
        return json({ ok: false, error: "payload_too_large" }, 413);
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      bytes.set(chunk, offset);
      offset += chunk.byteLength;
    }
    body = JSON.parse(new TextDecoder().decode(bytes));
  } catch {
    return json({ ok: false, error: "invalid_json" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)
    || typeof body.id !== "string" || !uuid.test(body.id) || !["good", "not_so_good"].includes(body.rating)
    || !locales.has(body.locale) || !["website", "app"].includes(body.surface)
    || typeof body.page !== "string" || body.page.length > 160
    || !/^\/[a-z0-9/_-]*$/i.test(body.page)) {
    return json({ ok: false, error: "invalid_payload" }, 400);
  }
  if (!env.DB) return json({ ok: false, error: "missing_database_binding" }, 503);

  try {
    const now = new Date();
    const ip = request.headers.get("cf-connecting-ip");
    // Daily rotation limits correlation. Never store raw IPs or user agents.
    const digest = ip ? await crypto.subtle.digest("SHA-256",
      new TextEncoder().encode(`${now.toISOString().slice(0, 10)}:${ip}`)) : null;
    const ipHash = digest ? Array.from(new Uint8Array(digest),
      (byte) => byte.toString(16).padStart(2, "0")).join("") : null;
    const windowStart = new Date(now.getTime() - 10 * 60 * 1000).toISOString();
    // The conditional insert is atomic; retries of an accepted ID never add a vote.
    const result = await env.DB.prepare(`
      INSERT INTO tool_ratings (id, rating, locale, surface, page, ip_hash, created_at)
      SELECT ?, ?, ?, ?, ?, ?, ?
      WHERE ? IS NULL OR
        (SELECT COUNT(*) FROM tool_ratings WHERE ip_hash = ? AND created_at >= ?) < 5
      ON CONFLICT(id) DO NOTHING
    `).bind(body.id, body.rating, body.locale, body.surface, body.page, ipHash,
      now.toISOString(), ipHash, ipHash, windowStart).run();
    if (result.meta.changes === 0) {
      const existing = await env.DB.prepare("SELECT id FROM tool_ratings WHERE id = ?")
        .bind(body.id).first();
      if (!existing) return json({ ok: false, error: "rate_limited" }, 429);
    }
    return json({ ok: true });
  } catch {
    return json({ ok: false, error: "storage_unavailable" }, 503);
  }
}

export const onRequest = () => json({ ok: false, error: "method_not_allowed" }, 405);
