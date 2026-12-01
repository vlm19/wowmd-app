// Check generated indexable routes, metadata, hreflang and guide links before deployment.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const origin = "https://wowmd.app";
const failures = [];
const assert = (condition, message) => { if (!condition) failures.push(message); };
const attrs = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((m) => attrs(m[0]));
const fileFor = (pathname) => {
  const relative = decodeURIComponent(pathname).replace(/^\//, "");
  const candidate = path.resolve(root, relative || "index.html");
  if (!candidate.startsWith(root + path.sep)) return null;
  for (const file of [candidate, candidate + ".html", path.join(candidate, "index.html")]) {
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return file;
  }
  return null;
};
const urls = [...fs.readFileSync(path.join(root, "sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
assert(urls.length > 0, "Sitemap is empty");
assert(new Set(urls).size === urls.length, "Sitemap has duplicate URLs");

for (const loc of urls) {
  const url = new URL(loc);
  assert(url.origin === origin && !url.search && !url.hash && !url.pathname.endsWith(".html"), `Noncanonical sitemap URL: ${loc}`);
  const file = fileFor(url.pathname);
  assert(file, `Sitemap target missing: ${loc}`);
  if (!file) continue;
  const html = fs.readFileSync(file, "utf8");
  assert(!/\{\{[^}]+\}\}/.test(html), `Unresolved template variable: ${loc}`);
  const links = tags(html, "link");
  const canonical = links.filter((tag) => tag.rel === "canonical");
  assert(canonical.length === 1 && canonical[0].href === loc, `Canonical mismatch: ${loc}`);
  assert(!tags(html, "meta").some((tag) => tag.name === "robots" && /noindex/i.test(tag.content)), `Noindex sitemap URL: ${loc}`);
  assert(/<title>[^<]+<\/title>/.test(html), `Missing title: ${loc}`);
  assert(tags(html, "meta").some((tag) => tag.name === "description" && tag.content?.trim()), `Missing description: ${loc}`);
  for (const tag of links.filter((tag) => tag.hreflang)) {
    assert(urls.includes(tag.href), `Hreflang target is not canonical in sitemap: ${loc} -> ${tag.href}`);
  }
  for (const match of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(match[1]); } catch { failures.push(`Invalid JSON-LD: ${loc}`); }
  }
}

const redirects = fs.readFileSync(path.join(root, "_redirects"), "utf8");
const guidePaths = [
  "github-markdown-folding",
  "markdown-viewer-online",
  "review-ai-markdown",
  "obsidian-reviewed-markdown",
  "compare",
  "zh/github-markdown-folding",
  "zh/markdown-viewer-online",
  "zh/review-ai-markdown",
  "zh/obsidian-reviewed-markdown",
  "zh/compare",
  "ja/github-markdown-folding"
];

for (const gp of guidePaths) {
  const guide = `${origin}/${gp}`;
  assert(urls.includes(guide), `Guide missing from sitemap: ${guide}`);
  assert(redirects.includes(`/${gp}.html /${gp} 301`), `Guide legacy URL redirect missing: /${gp}.html`);
  const guideFile = fileFor(new URL(guide).pathname);
  if (!guideFile) continue;
  const html = fs.readFileSync(guideFile, "utf8");
  for (const tag of [...tags(html, "a"), ...tags(html, "img"), ...tags(html, "link"), ...tags(html, "script")]) {
    const href = tag.href || tag.src;
    if (!href) continue;
    const target = new URL(href, guide);
    if (target.origin !== origin) continue;
    const file = fileFor(target.pathname);
    assert(file, `Guide target missing in ${gp}: ${href}`);
    if (file && target.hash) {
      const targetHtml = fs.readFileSync(file, "utf8");
      assert(tags(targetHtml, "[a-z][a-z0-9]*").some((t) => t.id === decodeURIComponent(target.hash.slice(1))), `Guide anchor missing in ${gp}: ${href}`);
    }
  }
  assert(/"@type":\s*"Article"/.test(html) && /"@type":\s*"BreadcrumbList"/.test(html), `Guide article/breadcrumb schema missing: ${gp}`);
}

for (const relative of ["index.html", "extension.html", "zh/index.html", "zh/extension.html", "ja/index.html", "ja/extension.html"]) {
  assert(tags(fs.readFileSync(path.join(root, relative), "utf8"), "a").some((t) => t.href === "github-markdown-folding"), `Folding guide not linked from ${relative}`);
}
for (const relative of ["index.html", "zh/index.html"]) {
  const anchors = tags(fs.readFileSync(path.join(root, relative), "utf8"), "a");
  for (const slug of ["markdown-viewer-online", "review-ai-markdown", "obsidian-reviewed-markdown", "compare"]) {
    assert(anchors.some((t) => t.href === slug), `Guide ${slug} not linked from ${relative}`);
  }
}

assert(fs.existsSync(path.join(root, "llms.txt")), "Missing llms.txt");
assert(fs.existsSync(path.join(root, "llms-full.txt")), "Missing llms-full.txt");

if (failures.length) {
  console.error(`SEO guard failed (${failures.length}):\n${failures.map((m) => `  - ${m}`).join("\n")}`);
  process.exit(1);
}
console.log(`SEO guard passed: ${urls.length} canonical sitemap routes, JSON-LD, hreflang, llms.txt/llms-full.txt and ${guidePaths.length} guides.`);
