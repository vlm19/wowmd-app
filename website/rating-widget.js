/* Shared by the marketing pages and the app. No document content is accessed. */
(() => {
  if (document.querySelector("wowmd-rating")) return;
  const storageKey = "wowmd.toolRating.v1";
  const dismissKey = "wowmd.toolRating.dismissed.v1";
  const assetBase = new URL(".", document.currentScript.src);
  let state;
  let dismissed = false;
  let sending = false;
  let retryTimer;
  let attempts = 0;
  try { state = JSON.parse(localStorage.getItem(storageKey)); } catch { /* Optional storage. */ }
  try { dismissed = sessionStorage.getItem(dismissKey) === "1"; } catch { /* Optional storage. */ }
  if (state?.status === "sent") return;
  // Discard corrupted or obsolete local state rather than blocking the prompt.
  if (state && (state.status !== "pending" || !state.payload?.id
    || !["good", "not_so_good"].includes(state.payload.rating))) state = null;

  const save = () => {
    try {
      if (state) localStorage.setItem(storageKey, JSON.stringify(state));
      else localStorage.removeItem(storageKey);
    } catch { /* The current page still works without persistent storage. */ }
  };
  const host = document.createElement("wowmd-rating");
  host.hidden = true;
  const shadow = host.attachShadow({ mode: "open" });
  const styles = document.createElement("link");
  styles.rel = "stylesheet";
  styles.href = new URL("rating-widget.css?v=20261124", assetBase).href;
  const panel = document.createElement("section");
  panel.setAttribute("aria-labelledby", "rating-question");
  panel.innerHTML = `<p id="rating-question"></p>
    <div class="choices"><button type="button" data-rating="good"></button>
    <button type="button" data-rating="not_so_good"></button></div>
    <button type="button" class="close"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8"/></svg></button>`;
  shadow.append(styles, panel);
  document.body.append(host);
  const globalStyles = document.createElement("link");
  globalStyles.rel = "stylesheet";
  globalStyles.href = styles.href;
  document.head.append(globalStyles);

  let messages;
  let locale = "en";
  const updateLocale = () => {
    const lang = document.documentElement.lang.toLowerCase().split("-")[0];
    locale = messages?.[lang] ? lang : "en";
    const copy = messages?.[locale];
    if (!copy) return;
    host.lang = locale;
    shadow.querySelector("p").textContent = copy.question;
    shadow.querySelector('[data-rating="good"]').textContent = copy.good;
    shadow.querySelector('[data-rating="not_so_good"]').textContent = copy.notSoGood;
    shadow.querySelector(".close").setAttribute("aria-label", copy.dismiss);
  };
  const updateTheme = () => {
    host.dataset.theme = document.querySelector(".app.theme-light") ? "light" : "dark";
    document.documentElement.style.setProperty("--wowmd-rating-dock-bg",
      host.dataset.theme === "light" ? "#f7f6f3" : "#1e1e1c");
  };
  const hide = () => {
    const wasOpen = !host.hidden;
    const scroll = document.body.scrollTop;
    host.hidden = true;
    document.documentElement.classList.remove("wowmd-rating-active");
    if (wasOpen) window.scrollTo({ top: scroll, behavior: "instant" });
  };
  const show = () => {
    if (state || dismissed || !messages) return;
    updateLocale();
    updateTheme();
    const scroll = window.scrollY;
    host.hidden = false;
    document.documentElement.classList.add("wowmd-rating-active");
    document.body.scrollTop = scroll;
  };
  // Reserve only the measured height. Page content scrolls above this small dock
  // instead of underneath a floating card, including inside the app workspace.
  new ResizeObserver(() => {
    if (!host.hidden) document.documentElement.style.setProperty("--wowmd-rating-reserve",
      `${Math.ceil(host.getBoundingClientRect().height + parseFloat(getComputedStyle(host).bottom) + 12)}px`);
  }).observe(host);
  const submitPending = async () => {
    if (state?.status !== "pending" || sending) return;
    sending = true;
    clearTimeout(retryTimer);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch(new URL("api/ratings", assetBase), {
        method: "POST",
        headers: { "content-type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify(state.payload),
        keepalive: true,
        signal: controller.signal
      });
      if (!response.ok || (await response.json()).ok !== true) throw new Error("rating_pending");
      state = { status: "sent" };
      save();
    } catch {
      // Reuse the same submission ID if a response was lost after D1 committed.
      if (++attempts < 3) retryTimer = setTimeout(submitPending, attempts * 5000);
    } finally {
      clearTimeout(timeout);
      sending = false;
    }
  };
  const pageCategory = () => {
    const pathname = location.pathname;
    if (/^\/(?:app\/)?reader(?:\/|$)/.test(pathname)) return "/app/reader";
    if (/^\/(?:app\/)?import(?:\/|$)/.test(pathname)) return "/app/import";
    if (/^\/app(?:\/|$)/.test(pathname)) return "/app";
    // Only known public routes are recorded, never arbitrary URLs or identifiers.
    const page = pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
    return /^\/(?:(?:zh|ja|ko|de|fr)(?:\/|$))?(?:pro|extension|support|privacy|terms|github-markdown-folding|markdown-viewer-online|review-ai-markdown|obsidian-reviewed-markdown|compare)?$/.test(page)
      ? page : "/other";
  };
  panel.querySelectorAll("[data-rating]").forEach((button) => {
    button.addEventListener("click", () => {
      if (state) return;
      const page = pageCategory();
      state = { status: "pending", payload: {
        id: crypto.randomUUID(), rating: button.dataset.rating, locale,
        surface: page.startsWith("/app") ? "app" : "website", page
      } };
      save();
      hide();
      void submitPending();
    });
  });
  shadow.querySelector(".close").addEventListener("click", () => {
    dismissed = true;
    try { sessionStorage.setItem(dismissKey, "1"); } catch { /* Hide this page only. */ }
    hide();
  });
  window.addEventListener("online", () => { attempts = 0; void submitPending(); });
  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey) return;
    try {
      const next = JSON.parse(event.newValue);
      if (next?.status === "sent" || next?.status === "pending") { state = next; hide(); }
    } catch { /* Ignore malformed values from another tab. */ }
  });
  new MutationObserver(updateLocale).observe(document.documentElement, {
    attributes: true, attributeFilter: ["lang"]
  });
  const app = document.querySelector("#root");
  if (app) new MutationObserver(updateTheme).observe(app, {
    subtree: true, childList: true, attributes: true, attributeFilter: ["class"]
  });
  // Keep persisted, unacknowledged votes hidden and retry on the next page load.
  if (state) { void submitPending(); return; }
  const isAppSurface = pageCategory().startsWith("/app");
  const delay = isAppSurface
    ? new Promise((resolve) => setTimeout(resolve, 8000))
    : new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        window.removeEventListener("scroll", onScroll);
        clearTimeout(timer);
        resolve();
      };
      const onScroll = () => {
        const scrollable = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (window.scrollY / scrollable >= 0.4) finish();
      };
      const timer = setTimeout(finish, 25000);
      window.addEventListener("scroll", onScroll, { passive: true });
    });
  Promise.all([delay, fetch(new URL("rating-messages.json?v=20261124", assetBase))
    .then((response) => { if (!response.ok) throw new Error("messages_unavailable"); return response.json(); })])
    .then(([, translations]) => { messages = translations; show(); })
    .catch(() => { /* Optional feedback must never interfere with using wowMD. */ });
})();
