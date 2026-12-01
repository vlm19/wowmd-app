const allowedFeatures = new Set([
  "local_md",
  "shareable_html",
  "highlight_annotate",
  "export_pdf"
]);

const MAX_BODY_BYTES = 4096;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store"
    }
  });

const isEmail = (value) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

const hashValue = async (value) => {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const normalizeText = (value, maxLength) =>
  String(value || "").trim().slice(0, maxLength);

const sanitizePageUrl = (value) => {
  const trimmed = normalizeText(value, 500);
  if (!trimmed) return "";
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.href.slice(0, 500) : "";
  } catch {
    return "";
  }
};

const validatePayload = (body) => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "invalid_payload" };
  }

  const type = normalizeText(body.type, 32);
  const email = normalizeText(body.email, 120);
  const message = normalizeText(body.message, 500);
  const customFeature = normalizeText(body.customFeature, 150);
  const features = Array.isArray(body.features)
    ? body.features.filter((feature) => allowedFeatures.has(feature))
    : [];

  if (type !== "feedback" && type !== "waiting_list") {
    return { error: "invalid_type" };
  }

  if (type === "feedback" && message.length === 0) {
    return { error: "invalid_message" };
  }

  if (type === "waiting_list") {
    if (!isEmail(email)) {
      return { error: "invalid_email" };
    }

    if (features.length === 0 && customFeature.length === 0) {
      return { error: "empty_interest" };
    }
  }

  return {
    data: {
      type,
      email,
      message,
      customFeature,
      features,
      source: normalizeText(body.source || "website_feedback_page", 80),
      locale: normalizeText(body.locale || "en", 16),
      pageUrl: sanitizePageUrl(body.pageUrl)
    }
  };
};

export const onRequestOptions = () =>
  new Response(null, {
    status: 204,
    headers: {
      "access-control-allow-methods": "POST, OPTIONS",
      "access-control-allow-headers": "content-type"
    }
  });

export const onRequestPost = async ({ request, env }) => {
  const origin = new URL(request.url).origin;
  if (
    (request.headers.get("origin") && request.headers.get("origin") !== origin) ||
    request.headers.get("sec-fetch-site") === "cross-site"
  ) {
    return json({ ok: false, error: "invalid_origin" }, 403);
  }

  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return json({ ok: false, error: "invalid_content_type" }, 415);
  }

  // Read at most MAX_BODY_BYTES, even when Content-Length is absent.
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
      if (size > MAX_BODY_BYTES) {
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

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ ok: false, error: "invalid_payload" }, 400);
  }

  if (body.company) {
    return json({ ok: true });
  }

  const { data, error } = validatePayload(body);
  if (error) {
    return json({ ok: false, error }, 400);
  }

  if (!env.DB) {
    return json({ ok: false, error: "missing_database_binding" }, 503);
  }

  try {
    const now = new Date();
    const createdAt = now.toISOString();
    const ip = request.headers.get("cf-connecting-ip") || "";
    // Daily-rotated IP-only hash prevents rate-limit bypass via User-Agent rotation
    // and avoids storing raw IPs or user agents.
    const ipHash = ip ? await hashValue(`${createdAt.slice(0, 10)}:${ip}`) : null;
    const windowStart = new Date(now.getTime() - 10 * 60 * 1000).toISOString();

    const result = await env.DB.prepare(
      `INSERT INTO feedback_entries (
        id, type, email, message, features_json, custom_feature,
        source, locale, page_url, user_agent, ip_hash, created_at
      )
      SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, ?, ?
      WHERE ? IS NULL OR
        (SELECT COUNT(*) FROM feedback_entries WHERE ip_hash = ? AND created_at >= ?) < 5`
    )
      .bind(
        crypto.randomUUID(),
        data.type,
        data.email || null,
        data.message || null,
        JSON.stringify(data.features),
        data.customFeature || null,
        data.source,
        data.locale,
        data.pageUrl,
        ipHash,
        createdAt,
        ipHash,
        ipHash,
        windowStart
      )
      .run();

    if (result.meta.changes === 0) {
      return json({ ok: false, error: "rate_limited" }, 429);
    }

    return json({ ok: true });
  } catch {
    return json({ ok: false, error: "storage_unavailable" }, 503);
  }
};

export const onRequest = () => json({ ok: false, error: "method_not_allowed" }, 405);
