import fs from "node:fs";
import path from "node:path";
import { enGuides } from "./guides-data-en.mjs";
import { zhGuides } from "./guides-data-zh.mjs";

const SITE_URL = "https://wowmd.app";

const UI_STRINGS = {
  en: {
    skip: "Skip to content",
    homeAria: "wowMD home",
    homeLabel: "Home",
    navAria: "Primary navigation",
    navExt: "Chrome Extension",
    navPro: "wowMD Pro",
    navApp: "Open App",
    tocAria: "Table of contents",
    byline: "wowMD Editorial",
    langLabel: "Language:",
    faqHeading: "Frequently asked questions",
    relatedHeading: "Related guides & comparisons",
    backHome: "Back to wowMD home",
    footerAria: "Footer",
    privacy: "Privacy",
    terms: "Terms",
    support: "Support",
    github: "GitHub"
  },
  zh: {
    skip: "跳到正文",
    homeAria: "wowMD 首页",
    homeLabel: "首页",
    navAria: "主导航",
    navExt: "Chrome 扩展",
    navPro: "wowMD Pro",
    navApp: "打开应用",
    tocAria: "本文目录",
    byline: "wowMD 编辑部",
    langLabel: "语言：",
    faqHeading: "常见问题",
    relatedHeading: "相关指南与对比",
    backHome: "返回 wowMD 中文首页",
    footerAria: "页脚",
    privacy: "隐私政策",
    terms: "服务条款",
    support: "支持与反馈",
    github: "GitHub"
  }
};

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const escapeAttr = (value) => escapeHtml(value).replaceAll('"', "&quot;");

export const allGeneratedGuides = [...enGuides, ...zhGuides];

export function renderGuidePage(guide, withRatingWidget) {
  const ui = UI_STRINGS[guide.lang];
  const base = guide.dir ? "../" : "";
  const canonicalPath = guide.dir ? `${guide.dir}/${guide.slug}` : guide.slug;
  const canonicalUrl = `${SITE_URL}/${canonicalPath}`;
  const homeCanonicalUrl = guide.dir ? `${SITE_URL}/${guide.dir}/` : `${SITE_URL}/`;
  const parentCanonicalUrl = guide.dir
    ? `${SITE_URL}/${guide.dir}/${guide.breadcrumbParent.href}`
    : `${SITE_URL}/${guide.breadcrumbParent.href}`;

  const hreflangTags = guide.alternates
    .map((alt) => `    <link rel="alternate" hreflang="${alt.lang}" href="${SITE_URL}/${alt.path}">`)
    .concat(
      `    <link rel="alternate" hreflang="x-default" href="${SITE_URL}/${guide.alternates[0].path}">`
    )
    .join("\n");

  const langBarHtml = guide.alternates
    .map((alt) => {
      if (alt.lang === guide.lang) return `<strong>${escapeHtml(alt.label)}</strong>`;
      const href = `${base}${alt.path}`;
      return `<a href="${href}" hreflang="${alt.lang}">${escapeHtml(alt.label)}</a>`;
    })
    .join("");

  const tocHtml = guide.toc
    .map((item) => `          <a href="#${item.id}">${escapeHtml(item.label)}</a>`)
    .join("\n");

  const faqSectionId = guide.toc.some((t) => t.id === "troubleshooting")
    ? "troubleshooting"
    : "faq";

  const faqsHtml = guide.faqs
    .map(
      (item) => `          <div class="guide-faq-item">
            <h3>${escapeHtml(item.q)}</h3>
            <p>${escapeHtml(item.a)}</p>
          </div>`
    )
    .join("\n");

  const relatedHtml = guide.related
    .map((item) => `            <a href="${item.href}">${escapeHtml(item.label)}</a>`)
    .join("\n");

  const graph = [
    {
      "@type": "Article",
      headline: guide.headline,
      description: guide.description,
      mainEntityOfPage: canonicalUrl,
      url: canonicalUrl,
      inLanguage: guide.lang,
      datePublished: guide.date,
      dateModified: guide.date,
      image: guide.ogImage,
      author: { "@type": "Organization", name: "wowMD", url: `${SITE_URL}/` },
      publisher: {
        "@type": "Organization",
        name: "wowMD",
        url: `${SITE_URL}/`,
        logo: { "@type": "ImageObject", url: `${SITE_URL}/assets/brand/logo-mark.svg` }
      }
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "wowMD", item: homeCanonicalUrl },
        { "@type": "ListItem", position: 2, name: guide.breadcrumbParent.name, item: parentCanonicalUrl },
        { "@type": "ListItem", position: 3, name: guide.breadcrumbLabel, item: canonicalUrl }
      ]
    },
    {
      "@type": "FAQPage",
      mainEntity: guide.faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a
        }
      }))
    }
  ];

  const primaryRel = guide.cta.primary.external ? ' target="_blank" rel="noreferrer"' : "";
  const secondaryRel = guide.cta.secondary.external ? ' target="_blank" rel="noreferrer"' : "";

  const html = `<!doctype html>
<html lang="${guide.lang}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${escapeHtml(guide.title)}</title>
    <meta name="description" content="${escapeAttr(guide.description)}">
    <meta name="robots" content="index,follow">
    <meta name="theme-color" content="#1e1e1c">
    <link rel="canonical" href="${canonicalUrl}">
${hreflangTags}
    <link rel="icon" href="${base}assets/brand/logo-mark.svg" type="image/svg+xml">
    <meta property="og:type" content="article">
    <meta property="og:site_name" content="wowMD">
    <meta property="og:title" content="${escapeAttr(guide.headline)}">
    <meta property="og:description" content="${escapeAttr(guide.description)}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:image" content="${guide.ogImage}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${escapeAttr(guide.ogImageAlt)}">
    <meta property="article:published_time" content="${guide.date}">
    <meta property="article:modified_time" content="${guide.date}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${escapeAttr(guide.headline)}">
    <meta name="twitter:description" content="${escapeAttr(guide.description)}">
    <meta name="twitter:image" content="${guide.ogImage}">
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-DZ25XTQKXS"></script>
    <script>window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());gtag('config','G-DZ25XTQKXS');</script>
    <script type="application/ld+json">
      ${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2).replace(/\n/g, "\n      ")}
    </script>
    <link rel="stylesheet" href="${base}styles.css?v=20261201-seo-p0">
    <link rel="stylesheet" href="${base}assets/guides.css?v=20261201-seo-p0">
  </head>
  <body class="site-v2 guide-page">
    <a class="guide-skip" href="#guide-content">${escapeHtml(ui.skip)}</a>
    <header class="site-header v2-header">
      <a class="logo-link" href="./" aria-label="${escapeAttr(ui.homeAria)}"><img src="${base}assets/brand/logo-lockup-outlined.svg" alt="wowMD" width="130" height="32"></a>
      <nav class="site-nav" aria-label="${escapeAttr(ui.navAria)}">
        <a class="nav-pro" href="${base}app/">${escapeHtml(ui.navApp)}</a>
        <a href="pro">${escapeHtml(ui.navPro)}</a>
        <a href="extension">${escapeHtml(ui.navExt)}</a>
      </nav>
    </header>
    <main id="guide-content" class="guide-main">
      <article>
        <header class="guide-heading">
          <div class="guide-lang-bar" aria-label="Language versions"><span>${escapeHtml(ui.langLabel)}</span>${langBarHtml}</div>
          <nav class="guide-breadcrumb" aria-label="Breadcrumb"><a href="./">${escapeHtml(ui.homeLabel)}</a><span aria-hidden="true"> / </span><a href="${guide.breadcrumbParent.href}">${escapeHtml(guide.breadcrumbParent.name)}</a></nav>
          <h1>${escapeHtml(guide.headline)}</h1>
          <p class="guide-lead">${escapeHtml(guide.lead)}</p>
          <p class="guide-byline">${escapeHtml(ui.byline)} · <time datetime="${guide.date}">${guide.date}</time></p>
        </header>

        <aside class="guide-answer-box" aria-label="${escapeAttr(guide.answerLabel)}">
          <p class="guide-answer-label">${escapeHtml(guide.answerLabel)}</p>
          <p>${escapeHtml(guide.answer)}</p>
        </aside>

        <nav class="guide-toc" aria-label="${escapeAttr(ui.tocAria)}">
${tocHtml}
        </nav>
${guide.bodyHtml}

        <section id="${faqSectionId}">
          <h2>${escapeHtml(ui.faqHeading)}</h2>
${faqsHtml}
        </section>

        <section class="guide-cta-box" aria-labelledby="guide-cta-title">
          <h2 id="guide-cta-title">${escapeHtml(guide.cta.title)}</h2>
          <p>${escapeHtml(guide.cta.body)}</p>
          <div class="guide-cta-actions">
            <a class="button button-primary" href="${guide.cta.primary.href}"${primaryRel}>${escapeHtml(guide.cta.primary.label)}</a>
            <a class="button button-secondary" href="${guide.cta.secondary.href}"${secondaryRel}>${escapeHtml(guide.cta.secondary.label)}</a>
          </div>
        </section>

        <section class="guide-related" aria-labelledby="guide-related-title">
          <h2 id="guide-related-title">${escapeHtml(ui.relatedHeading)}</h2>
          <div class="guide-related-list">
${relatedHtml}
          </div>
        </section>

        <footer class="guide-end">
          <a href="./">${escapeHtml(ui.backHome)}</a>
        </footer>
      </article>
    </main>
    <footer class="site-footer">
      <div class="footer-brand"><img src="${base}assets/brand/logo-wordmark-outlined.svg" alt="wowMD" width="88" height="24"></div>
      <nav class="footer-links" aria-label="${escapeAttr(ui.footerAria)}">
        <a href="privacy">${escapeHtml(ui.privacy)}</a>
        <a href="terms">${escapeHtml(ui.terms)}</a>
        <a class="support-link" href="support">${escapeHtml(ui.support)}</a>
        <a class="footer-github" href="https://github.com/bg4abs/wowmd-app" target="_blank" rel="noreferrer">${escapeHtml(ui.github)}</a>
      </nav>
    </footer>
    <script src="${base}script.js?v=20260730-open-source"></script>
  </body>
</html>`;

  return withRatingWidget(html);
}

export function buildAllGuides(root, withRatingWidget) {
  for (const guide of allGeneratedGuides) {
    const outDir = guide.dir ? path.join(root, guide.dir) : root;
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, `${guide.slug}.html`),
      renderGuidePage(guide, withRatingWidget),
      "utf8"
    );
  }
  return allGeneratedGuides.map((g) => ({
    path: g.dir ? `${g.dir}/${g.slug}` : g.slug,
    date: g.date,
    lang: g.lang,
    alternates: g.alternates
  }));
}

export function landingGuidesHubHtml(code) {
  if (code === "en") {
    return `      <section class="home-guides-hub" aria-labelledby="home-guides-title">
        <h2 id="home-guides-title">Guides &amp; comparisons</h2>
        <p>Practical workflows for reading, annotating, folding, and reviewing Markdown locally.</p>
        <div class="guides-hub-grid">
          <a class="guides-hub-card" href="markdown-viewer-online"><strong>Local Markdown Viewer Online</strong><span>Open .md files in your browser with zero uploads.</span></a>
          <a class="guides-hub-card" href="review-ai-markdown"><strong>Review AI-Generated Markdown</strong><span>Turn Claude, Cursor, or ChatGPT drafts into Ticket JSON.</span></a>
          <a class="guides-hub-card" href="obsidian-reviewed-markdown"><strong>Reviewed Markdown for Obsidian</strong><span>Export Obsidian callouts &amp; tags without editing the source.</span></a>
          <a class="guides-hub-card" href="github-markdown-folding"><strong>GitHub Markdown Folding Guide</strong><span>Write &lt;details&gt; syntax or fold any public README locally.</span></a>
          <a class="guides-hub-card" href="compare"><strong>wowMD vs Plannotator &amp; Obsidian</strong><span>Side-by-side comparison and when not to use wowMD.</span></a>
        </div>
      </section>\n\n`;
  }
  if (code === "zh") {
    return `      <section class="home-guides-hub" aria-labelledby="home-guides-title">
        <h2 id="home-guides-title">实用指南与工具对比</h2>
        <p>围绕本地阅读、AI 计划审阅、Obsidian 导出与 GitHub README 折叠的完整操作方案。</p>
        <div class="guides-hub-grid">
          <a class="guides-hub-card" href="markdown-viewer-online"><strong>纯本地在线 Markdown 阅读器</strong><span>浏览器直接打开 .md 文件，绝不上传服务器。</span></a>
          <a class="guides-hub-card" href="review-ai-markdown"><strong>如何审阅 AI 生成的长 Markdown</strong><span>用 4 种评审类型 + Ticket JSON 闭环精准返工。</span></a>
          <a class="guides-hub-card" href="obsidian-reviewed-markdown"><strong>导出 Obsidian 审阅副本</strong><span>不改原文，生成原生 Callouts 与属性标签。</span></a>
          <a class="guides-hub-card" href="github-markdown-folding"><strong>GitHub Markdown 折叠指南</strong><span>details 写法示例与不改原文 H2 折叠阅读。</span></a>
          <a class="guides-hub-card" href="compare"><strong>wowMD 对比 Plannotator 与 Obsidian</strong><span>横向能力对比，以及什么时候不该用 wowMD。</span></a>
        </div>
      </section>\n\n`;
  }
  return "";
}

export function extensionGuidePromoHtml(code) {
  if (code === "en") {
    return `      <section class="section folding-howto" id="how-to-fold" aria-labelledby="folding-howto-title">
        <h2 id="folding-howto-title">How to fold long GitHub READMEs</h2>
        <p>Want to collapse sections in your own README with <code>&lt;details&gt;</code>, or fold someone else's long GitHub Markdown without editing the repo? <a href="github-markdown-folding">Read the GitHub Markdown folding guide &rarr;</a></p>
      </section>\n\n`;
  }
  if (code === "zh") {
    return `      <section class="section folding-howto" id="how-to-fold" aria-labelledby="folding-howto-title">
        <h2 id="folding-howto-title">如何折叠超长 GitHub README</h2>
        <p>想学习在 README 里写 <code>&lt;details&gt;</code> 折叠语法，或在不修改原文的情况下按 H2 章节折叠阅读？<a href="github-markdown-folding">查看 GitHub Markdown 折叠指南 &rarr;</a></p>
      </section>\n\n`;
  }
  return "";
}
