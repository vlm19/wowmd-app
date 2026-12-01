import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { guidePath, guideDate, guideStyles, landingGuide, extensionGuide } from "./ja-folding-guide.mjs";
import { inlineTablerIcons } from "./inline-icons.mjs";
import { buildAllGuides, landingGuidesHubHtml, extensionGuidePromoHtml } from "./build-guides.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const landingTemplatePath = path.join(root, "landing-template.html");
const templatePath = path.join(root, "template.html");
const proTemplatePath = path.join(root, "pro-template.html");
const privacyTemplatePath = path.join(root, "privacy-template.html");
const termsTemplatePath = path.join(root, "terms-template.html");
const supportTemplatePath = path.join(root, "support-template.html");
const i18nDir = path.join(root, "i18n");
const siteUrl = "https://wowmd.app";
const withRatingWidget = (html) => html.replace("</body>",
  '  <script src="/rating-widget.js?v=20261201-seo-p0" defer></script>\n  </body>');
// Only publish dates for pages whose significant update is known. Unknown dates
// are omitted instead of assigning a stale date or the current build time.
const p0SeoDate = "2026-12-01";
const sitemapLastmods = new Map([
  ["", p0SeoDate],
  ["extension", p0SeoDate],
  ["pro", p0SeoDate],
  ["support", p0SeoDate],
  ["zh/", p0SeoDate],
  ["zh/extension", p0SeoDate],
  ["zh/pro", p0SeoDate],
  ["zh/support", p0SeoDate],
  ["ja/", p0SeoDate],
  ["ja/extension", p0SeoDate],
  ["ja/pro", p0SeoDate],
  ["ja/support", p0SeoDate],
  ["ko/", p0SeoDate],
  ["ko/extension", p0SeoDate],
  ["ko/pro", p0SeoDate],
  ["ko/support", p0SeoDate],
  ["de/", p0SeoDate],
  ["de/extension", p0SeoDate],
  ["de/pro", p0SeoDate],
  ["de/support", p0SeoDate],
  ["fr/", p0SeoDate],
  ["fr/extension", p0SeoDate],
  ["fr/pro", p0SeoDate],
  ["fr/support", p0SeoDate],
  [guidePath, guideDate]
]);

const languages = [
  { code: "en", dir: "", flag: "gb.svg", name: "EN" },
  { code: "zh", dir: "zh", flag: "cn.svg", name: "ZH" },
  { code: "ja", dir: "ja", flag: "jp.svg", name: "JA" },
  { code: "ko", dir: "ko", flag: "kr.svg", name: "KO" },
  { code: "de", dir: "de", flag: "de.svg", name: "DE" },
  { code: "fr", dir: "fr", flag: "fr.svg", name: "FR" }
];

const landingTemplate = fs.readFileSync(landingTemplatePath, "utf8");
const template = fs.readFileSync(templatePath, "utf8");
const proTemplate = fs.readFileSync(proTemplatePath, "utf8");
const privacyTemplate = fs.readFileSync(privacyTemplatePath, "utf8");
const termsTemplate = fs.readFileSync(termsTemplatePath, "utf8");
const supportTemplate = fs.readFileSync(supportTemplatePath, "utf8");

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const escapeAttr = (value) =>
  escapeHtml(value).replaceAll('"', "&quot;");

const escapeJson = (value) =>
  String(value).replaceAll("\\", "\\\\").replaceAll('"', '\\"').replaceAll("\r", "").replaceAll("\n", "\\n");

const buildFaqGraphEntry = (pairs, data) => {
  if (!pairs?.length) return "";
  const mainEntity = pairs
    .map(([qKey, aKey]) => ({
      "@type": "Question",
      name: data[qKey],
      acceptedAnswer: {
        "@type": "Answer",
        text: data[aKey]
      }
    }))
    .filter((item) => item.name && item.acceptedAnswer.text);
  if (!mainEntity.length) return "";
  const entry = {
    "@type": "FAQPage",
    mainEntity
  };
  return ",\n          " + JSON.stringify(entry, null, 2).replace(/\n/g, "\n          ");
};

const FAQ_PAIRS = {
  "index.html": [
    ["landing.faqWhatQ", "landing.faqWhatA"],
    ["landing.faqFreeQ", "landing.faqFreeA"],
    ["landing.faqUploadQ", "landing.faqUploadA"],
    ["landing.faqDiffQ", "landing.faqDiffA"],
    ["landing.faqExportQ", "landing.faqExportA"],
    ["landing.faqAiQ", "landing.faqAiA"]
  ],
  "pro.html": [
    ["pro.faqUploadQ", "pro.faqUploadA"],
    ["pro.faqDiffQ", "pro.faqDiffA"],
    ["pro.faqTicketQ", "pro.faqTicketA"],
    ["pro.faqSourceQ", "pro.faqSourceA"]
  ],
  "support.html": [
    ["support.faqReanchorQ", "support.faqReanchorA"],
    ["support.faqUploadQ", "support.faqUploadA"],
    ["support.faqStorageQ", "support.faqStorageA"],
    ["support.faqJsonQ", "support.faqJsonA"]
  ]
};

const replaceElementText = (html, key, value) => {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(<([a-z0-9]+)\\b[^>]*data-i18n="${escapedKey}"[^>]*>)[\\s\\S]*?(<\\/\\2>)`, "gi");
  return html.replace(pattern, `$1${escapeHtml(value)}$3`);
};

const replaceContentAttr = (html, key, value) => {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // Match the whole <meta> tag carrying data-i18n-content="key" (attribute order
  // independent), then replace its content="..." value.
  const tagPattern = new RegExp(`<meta\\b[^>]*\\bdata-i18n-content="${escapedKey}"[^>]*>`, "gi");
  // Require whitespace before `content=` so it targets the real content attribute,
  // not the `content=` substring inside `data-i18n-content=`.
  return html.replace(tagPattern, (tag) =>
    tag.replace(/(\scontent=")[^"]*(")/i, `$1${escapeAttr(value)}$2`),
  );
};

const replacePlaceholderAttr = (html, key, value) => {
  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(`(<(?:input|textarea)\\b(?=[^>]*data-i18n-placeholder="${escapedKey}")[^>]*placeholder=")[^"]*(")`, "gi");
  return html.replace(pattern, `$1${escapeAttr(value)}$2`);
};

const setSelectedLanguage = (html, code) =>
  html.replace(
    /(<a role="option" data-language-option="[^"]+"[^>]*?) aria-selected="true"([^>]*>)/g,
    "$1$2",
  ).replace(
    new RegExp(`(<a role="option" data-language-option="${code}"[^>]*)(>)`),
    '$1 aria-selected="true"$2'
  );

const applyTemplateVars = (html, vars) => {
  let output = html;
  for (const [key, value] of Object.entries(vars)) {
    output = output.replaceAll(`{{${key}}}`, value);
  }
  return output;
};

const localeUrl = (currentDir, targetDir, fileName = "index.html") => {
  const prefix = currentDir ? "../" : "";
  if (fileName === "index.html") {
    if (targetDir) return `${prefix}${targetDir}/`;
    return currentDir ? "../" : "./";
  }
  const clean = fileName.replace(/\.html$/, "");
  return targetDir ? `${prefix}${targetDir}/${clean}` : `${prefix}${clean}`;
};

const localeFileUrl = (currentDir, targetDir, fileName) => {
  const prefix = currentDir ? "../" : "";
  const clean = fileName.replace(/\.html$/, "");
  return targetDir ? `${prefix}${targetDir}/${clean}` : `${prefix}${clean}`;
};

const pagePath = (dir, fileName = "index.html") => {
  const prefix = dir ? `${dir}/` : "";
  const clean = fileName.replace(/\.html$/, "");
  return `${prefix}${clean}`;
};

const supportUrlFor = () => "support";

const marketingPages = {
  "index.html": {
    template: landingTemplate,
    metaTitleKey: "landing.metaTitle",
    metaDescriptionKey: "landing.metaDescription",
    type: "WebSite",
    priority: "1.0"
  },
  "extension.html": {
    template,
    metaTitleKey: "extension.metaTitle",
    metaDescriptionKey: "extension.metaDescription",
    type: "SoftwareApplication",
    priority: "0.9"
  },
  "pro.html": {
    template: proTemplate,
    metaTitleKey: "pro.metaTitle",
    metaDescriptionKey: "pro.metaDescription",
    type: "SoftwareApplication",
    priority: "0.9"
  }
};

const writePage = ({ code, dir, flag, name }, fileName = "index.html") => {
  const dataPath = path.join(i18nDir, `${code}.json`);
  const data = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  const base = dir ? "../" : "";
  const isPrivacyPage = fileName === "privacy.html";
  const isTermsPage = fileName === "terms.html";
  const isIndexPage = fileName === "index.html";
  const pageConfig = marketingPages[fileName];
  const canonicalUrl = isIndexPage
    ? dir ? `${siteUrl}/${dir}/` : `${siteUrl}/`
    : `${siteUrl}/${pagePath(dir, fileName)}`;
  const outputDir = dir ? path.join(root, dir) : root;
  const outputPath = path.join(outputDir, fileName);
  const metaTitle = isPrivacyPage
    ? data["privacyPage.metaTitle"]
    : isTermsPage
      ? data["termsPage.metaTitle"]
      : data[pageConfig?.metaTitleKey] || data["meta.title"];
  const metaDescription = isPrivacyPage
    ? data["privacyPage.metaDescription"]
    : isTermsPage
      ? data["termsPage.metaDescription"]
      : data[pageConfig?.metaDescriptionKey] || data["meta.description"];
  const ogImageAltKey = isIndexPage ? "landing.ogImageAlt"
    : isPrivacyPage ? "privacy.ogImageAlt"
    : isTermsPage ? "terms.ogImageAlt"
    : pageConfig?.metaTitleKey ? pageConfig.metaTitleKey.replace("metaTitle", "ogImageAlt") : "";
  const ogImageAlt = data[ogImageAltKey] || "";

  let html = isPrivacyPage ? privacyTemplate : isTermsPage ? termsTemplate : pageConfig.template;
  for (const [key, value] of Object.entries(data)) {
    html = replaceElementText(html, key, value);
    html = replaceContentAttr(html, key, value);
    html = replacePlaceholderAttr(html, key, value);
  }

  html = applyTemplateVars(html, {
    lang: code,
    base,
    canonicalUrl,
    guideStyles:
      code === "ja" && (isIndexPage || fileName === "extension.html")
        ? guideStyles
        : (code === "en" || code === "zh") && fileName === "extension.html"
          ? `\n    <link rel="stylesheet" href="${base}assets/guides.css?v=20261201-seo-p0">`
          : "",
    foldingGuide:
      code === "ja"
        ? isIndexPage ? landingGuide : fileName === "extension.html" ? extensionGuide : ""
        : isIndexPage
          ? landingGuidesHubHtml(code)
          : fileName === "extension.html"
            ? extensionGuidePromoHtml(code)
            : "",
    homeUrl: "./",
    extensionUrl: "extension",
    proUrl: "pro",
    appUrl: `${base}app/`,
    privacyUrl: "privacy",
    termsUrl: "terms",
    supportUrl: supportUrlFor(dir, code),
    currentFlag: `${base}assets/flags/${flag}`,
    languageName: name,
    ogImageAlt: escapeAttr(ogImageAlt),
    localeUrlEn: localeUrl(dir, "", fileName),
    localeUrlZh: localeUrl(dir, "zh", fileName),
    localeUrlJa: localeUrl(dir, "ja", fileName),
    localeUrlKo: localeUrl(dir, "ko", fileName),
    localeUrlDe: localeUrl(dir, "de", fileName),
    localeUrlFr: localeUrl(dir, "fr", fileName),
    localeSupportUrlEn: localeFileUrl(dir, "", "support.html"),
    localeSupportUrlZh: localeFileUrl(dir, "zh", "support.html"),
    metaTitle: escapeAttr(metaTitle),
    metaDescription: escapeAttr(metaDescription),
    privacyMetaTitle: escapeAttr(metaTitle),
    privacyMetaDescription: escapeAttr(metaDescription),
    termsMetaTitle: escapeAttr(metaTitle),
    termsMetaDescription: escapeAttr(metaDescription),
    jsonDescription: escapeJson(metaDescription),
    extensionCanonicalUrl: `${siteUrl}/${pagePath(dir, "extension.html")}`,
    proCanonicalUrl: `${siteUrl}/${pagePath(dir, "pro.html")}`,
    extensionJsonDescription: escapeJson(data["extension.metaDescription"] || metaDescription),
    proJsonDescription: escapeJson(data["pro.metaDescription"] || metaDescription),
    faqGraphEntry: buildFaqGraphEntry(FAQ_PAIRS[fileName], data),
    schemaType: pageConfig?.type || "WebPage"
  });
  html = inlineTablerIcons(html);
  html = setSelectedLanguage(html, code);
  html = html.replaceAll(/ data-i18n-content="[^"]+"/g, "");
  html = html.replaceAll(/ data-i18n-placeholder="[^"]+"/g, "");
  html = html.replaceAll(/ data-i18n="[^"]+"/g, "");

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, withRatingWidget(html), "utf8");
};

const writeSupportPage = ({ code, dir, flag, name }) => {
  const data = JSON.parse(fs.readFileSync(path.join(i18nDir, `${code}.json`), "utf8"));
  const base = dir ? "../" : "";
  const outputDir = dir ? path.join(root, dir) : root;
  const outputPath = path.join(outputDir, "support.html");
  const canonicalUrl = `${siteUrl}/${pagePath(dir, "support.html")}`;
  const metaTitle = data["support.metaTitle"];
  const metaDescription = data["support.metaDescription"];
  const ogImageAlt = data["support.ogImageAlt"] || data["support.ogImageAlt"];

  let html = supportTemplate;
  for (const [key, value] of Object.entries(data)) {
    html = replaceElementText(html, key, value);
    html = replaceContentAttr(html, key, value);
    html = replacePlaceholderAttr(html, key, value);
  }
  html = applyTemplateVars(html, {
    lang: code,
    base,
    canonicalUrl,
    homeUrl: "./",
    extensionUrl: "extension",
    proUrl: "pro",
    appUrl: `${base}app/`,
    privacyUrl: "privacy",
    termsUrl: "terms",
    supportUrl: "support",
    currentFlag: `${base}assets/flags/${flag}`,
    languageName: name,
    metaTitle: escapeAttr(metaTitle),
    metaDescription: escapeAttr(metaDescription),
    jsonDescription: escapeJson(metaDescription),
    faqGraphEntry: buildFaqGraphEntry(FAQ_PAIRS["support.html"], data),
    ogImageAlt: escapeAttr(ogImageAlt),
    localeUrlEn: localeFileUrl(dir, "", "support.html"),
    localeUrlZh: localeFileUrl(dir, "zh", "support.html"),
    localeUrlJa: localeFileUrl(dir, "ja", "support.html"),
    localeUrlKo: localeFileUrl(dir, "ko", "support.html"),
    localeUrlDe: localeFileUrl(dir, "de", "support.html"),
    localeUrlFr: localeFileUrl(dir, "fr", "support.html")
  });
  html = inlineTablerIcons(html);
  html = setSelectedLanguage(html, code);
  html = html.replaceAll(/ data-i18n-content="[^"]+"/g, "");
  html = html.replaceAll(/ data-i18n-placeholder="[^"]+"/g, "");
  html = html.replaceAll(/ data-i18n="[^"]+"/g, "");

  fs.mkdirSync(outputDir, { recursive: true });
  fs.writeFileSync(outputPath, withRatingWidget(html), "utf8");
};

for (const language of languages) {
  for (const fileName of Object.keys(marketingPages)) {
    writePage(language, fileName);
  }
  writePage(language, "privacy.html");
  writePage(language, "terms.html");
  writeSupportPage(language);
}

const generatedGuides = buildAllGuides(root, withRatingWidget);
for (const g of generatedGuides) sitemapLastmods.set(g.path, g.date);

const guideTemplate = fs.readFileSync(path.join(root, "folding-guide-template.html"), "utf8");
fs.writeFileSync(path.join(root, `${guidePath}.html`), withRatingWidget(applyTemplateVars(guideTemplate, {
  canonicalUrl: `${siteUrl}/${guidePath}`,
  guideDate
})), "utf8");

const ratingMessages = Object.fromEntries(languages.map(({ code }) => {
  const data = JSON.parse(fs.readFileSync(path.join(i18nDir, `${code}.json`), "utf8"));
  return [code, Object.fromEntries(["question", "good", "notSoGood", "dismiss"]
    .map((key) => {
      const value = data[`rating.${key}`];
      if (typeof value !== "string" || !value.trim()) throw new Error(`Missing rating.${key} for ${code}`);
      return [key, value];
    }))];
}));
fs.writeFileSync(path.join(root, "rating-messages.json"), JSON.stringify(ratingMessages, null, 2) + "\n");

const lastmodFor = (loc) => {
  const date = sitemapLastmods.get(loc.slice(siteUrl.length + 1));
  return date ? `\n    <lastmod>${date}</lastmod>` : "";
};

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${siteUrl}/app/</loc>
    <lastmod>${p0SeoDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
${languages
  .flatMap(({ dir }) => [
    { loc: dir ? `${siteUrl}/${dir}/` : `${siteUrl}/`, priority: dir ? "0.8" : "1.0" },
    { loc: `${siteUrl}/${pagePath(dir, "extension.html")}`, priority: "0.9" },
    { loc: `${siteUrl}/${pagePath(dir, "pro.html")}`, priority: "0.9" },
    { loc: `${siteUrl}/${pagePath(dir, "support.html")}`, priority: "0.7" },
    { loc: `${siteUrl}/${pagePath(dir, "privacy.html")}`, priority: "0.6" },
    { loc: `${siteUrl}/${pagePath(dir, "terms.html")}`, priority: "0.6" }
  ])
  .concat(generatedGuides.map((g) => ({ loc: `${siteUrl}/${g.path}`, priority: "0.85" })))
  .concat({ loc: `${siteUrl}/${guidePath}`, priority: "0.85" })
  .map(({ loc, priority }) => {
    return `  <url>
    <loc>${loc}</loc>${lastmodFor(loc)}
    <changefreq>weekly</changefreq>
    <priority>${priority}</priority>
  </url>`;
  })
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(root, "sitemap.xml"), sitemap, "utf8");

console.log(`Generated ${languages.length * 6} localized pages and ${generatedGuides.length + 1} guides.`);
