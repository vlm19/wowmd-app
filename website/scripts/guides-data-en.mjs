export const GUIDE_DATE = "2026-12-01";

export const enGuides = [
  {
    slug: "github-markdown-folding",
    lang: "en",
    dir: "",
    date: GUIDE_DATE,
    title: "GitHub Markdown Folding: Write <details> or Fold Any README | wowMD",
    headline: "GitHub Markdown Folding: How to Write Collapsible Sections or Fold Any README",
    description: "Learn how to collapse sections in GitHub Markdown using <details> and <summary> with working examples, or fold long public READMEs in reader view without editing the repo.",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "wowMD reader view folding long GitHub Markdown sections",
    breadcrumbParent: { name: "Chrome Extension", href: "extension" },
    breadcrumbLabel: "GitHub Markdown Folding",
    lead: "To add collapsible sections to your own README, use HTML <details> and <summary> tags. To fold sections in someone else's long GitHub README without touching the source file, use reader-side H2 folding.",
    answerLabel: "Short Answer",
    answer: "GitHub Flavored Markdown supports collapsible sections with <details><summary>Label</summary> followed by a blank line and Markdown content. If you cannot or do not want to edit the repository, the free open-source wowMD Chrome extension adds outline navigation and H2 section folding locally in your browser without modifying the file.",
    toc: [
      { id: "choose", label: "Write collapsible syntax vs fold as a reader" },
      { id: "write", label: "How to write <details> and <summary> in GitHub Markdown" },
      { id: "read", label: "How to fold long GitHub READMEs without editing them" },
      { id: "troubleshooting", label: "Common folding issues & FAQ" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "github-markdown-folding" },
      { lang: "zh", label: "简体中文", path: "zh/github-markdown-folding" },
      { lang: "ja", label: "日本語", path: "ja/github-markdown-folding" }
    ],
    bodyHtml: `
        <section id="choose">
          <h2>When to write <code>&lt;details&gt;</code> vs fold as a reader</h2>
          <dl class="guide-choices">
            <div><dt>You maintain the repository and want every visitor to see collapsed blocks</dt><dd><a href="#write">Use <code>&lt;details&gt;</code> and <code>&lt;summary&gt;</code> in the Markdown source.</a> Once committed, GitHub renders native toggle blocks for all readers without any browser extension.</dd></div>
            <div><dt>You are reading someone else's long README or docs file</dt><dd><a href="#read">Use wowMD reader-side folding.</a> Open any public GitHub README or <code>.md</code> file with an adaptive outline and collapse H2 sections you do not need—zero repo permissions required.</dd></div>
          </dl>
        </section>

        <section id="write">
          <h2>How to write collapsible sections in GitHub Markdown</h2>
          <p>Wrap the content you want hidden inside <code>&lt;details&gt;</code> and place the clickable heading inside <code>&lt;summary&gt;</code>. Always leave a <strong>blank line</strong> right after <code>&lt;/summary&gt;</code> so GitHub parses Markdown headings, lists, tables, and fenced code blocks inside it.</p>
          <pre aria-label="GitHub Markdown details and summary example"><code>&lt;details&gt;
&lt;summary&gt;Show installation steps&lt;/summary&gt;

### Installation

1. Clone the repository.
2. Install dependencies:

\`\`\`bash
npm install
\`\`\`

&lt;/details&gt;</code></pre>
          <div class="guide-preview">
            <p>Try the live collapsible block below:</p>
            <details>
              <summary>Show installation steps</summary>
              <h3>Installation</h3>
              <ol><li>Clone the repository.</li><li>Install dependencies:</li></ol>
              <pre><code>npm install</code></pre>
            </details>
          </div>
          <p>To make a section start expanded by default, use <code>&lt;details open&gt;</code>. Keep summary labels specific (e.g., <em>"Show macOS troubleshooting"</em> instead of <em>"Details"</em>) so readers scanning the page know what is inside.</p>
          <p class="guide-reference">Reference: <a href="https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-collapsed-sections" target="_blank" rel="noreferrer">GitHub Docs — Organizing information with collapsed sections</a></p>
        </section>

        <section id="read">
          <h2>How to fold long GitHub READMEs without editing the file</h2>
          <p>Most open-source READMEs, changelogs, and API docs do not wrap every section in <code>&lt;details&gt;</code>. The free <a href="extension">wowMD Chrome extension</a> transforms supported public GitHub Markdown pages into a structured reader with H2 folding and a sticky outline.</p>
          <ol class="guide-steps">
            <li><strong>Install wowMD from the Chrome Web Store.</strong> Add the free <a href="https://chromewebstore.google.com/detail/wowmd/lphibgbpadkfdmhilejjcomoomgkkjmh" target="_blank" rel="noreferrer">wowMD Chrome extension</a> (open source under Apache-2.0, zero document uploads).</li>
            <li><strong>Open any public GitHub README or <code>.md</code> file.</strong> Click <strong>Better View</strong> on supported long Markdown pages.</li>
            <li><strong>Jump by outline and collapse H2 headings.</strong> Fold sections you have finished reading, scroll wide tables horizontally, and inspect syntax-highlighted code blocks cleanly.</li>
          </ol>
          <figure>
            <img src="assets/guides/extension-reader.webp" width="1600" height="860" loading="lazy" decoding="async" alt="wowMD reader view showing a public GitHub README with left outline and H2 section folding buttons">
            <figcaption>wowMD Chrome extension rendering a public GitHub README with an outline and H2 collapse buttons—without changing the repository.</figcaption>
          </figure>
          <p>Scope note: the extension works on public GitHub repository READMEs and <code>.md</code> / <code>.markdown</code> files. It does not support private repos, GitHub Issues, PRs, or Wikis. If you need local files, typed annotations, cross-version anchoring, or export, continue into <a href="pro">wowMD Pro</a>.</p>
        </section>`,
    faqs: [
      {
        q: "Why does Markdown inside <details> render as plain text on GitHub?",
        a: "GitHub requires a blank line directly after </summary> before any Markdown heading, list, table, or code fence. Without that blank line, the parser treats the interior as raw HTML text."
      },
      {
        q: "Can I fold sections of a GitHub README I do not own?",
        a: "Yes. Reader-side tools like the wowMD Chrome extension add H2 section folding and an interactive outline locally in your browser without modifying or committing anything to the repository."
      },
      {
        q: "Does folding in wowMD change what other people see on GitHub?",
        a: "No. Reader-side folding only changes your local view. If you want collapsed sections visible to everyone who visits the repo, commit <details> and <summary> tags into the Markdown source."
      }
    ],
    cta: {
      title: "Read long GitHub READMEs with structure",
      body: "Install the free Chrome extension for GitHub reading, or open local Markdown files in wowMD Pro for typed review and export.",
      primary: { label: "Add wowMD to Chrome", href: "https://chromewebstore.google.com/detail/wowmd/lphibgbpadkfdmhilejjcomoomgkkjmh", external: true },
      secondary: { label: "Explore wowMD Pro", href: "pro" }
    },
    related: [
      { label: "Local Markdown Viewer Online (No Upload)", href: "markdown-viewer-online" },
      { label: "How to Review AI-Generated Markdown", href: "review-ai-markdown" },
      { label: "Compare wowMD vs Plannotator & Obsidian", href: "compare" },
      { label: "wowMD Chrome Extension Details", href: "extension" }
    ]
  },
  {
    slug: "markdown-viewer-online",
    lang: "en",
    dir: "",
    date: GUIDE_DATE,
    title: "Local Markdown Viewer Online — Open .md Files in Browser Without Upload | wowMD",
    headline: "Local Markdown Viewer Online: Open .md Files in Your Browser Without Uploading",
    description: "Open and read local .md and .markdown files directly in your browser with outline navigation, H2 folding, wide tables, syntax highlighting, and private typed annotations. Zero server uploads.",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "wowMD Pro local Markdown viewer with document outline and notes panel",
    breadcrumbParent: { name: "wowMD Pro", href: "pro" },
    breadcrumbLabel: "Local Markdown Viewer Online",
    lead: "Need to open a local .md or .markdown file quickly without installing a desktop app or uploading private specs to a cloud website? wowMD Pro runs 100% locally in your browser and never touches your original file.",
    answerLabel: "Short Answer",
    answer: "wowMD Pro (wowmd.app/app/) is a free, open-source (Apache-2.0) browser-based local Markdown viewer and review workspace. Drag and drop any .md or .markdown file to read it with an adaptive outline, H2 section folding, full-text search, syntax-highlighted code, scrollable wide tables, and optional non-destructive annotations—with zero server upload and no account required.",
    toc: [
      { id: "how", label: "How to open a local .md file in your browser" },
      { id: "features", label: "What makes wowMD better than a basic Markdown previewer" },
      { id: "privacy", label: "Privacy guarantee: local-first and non-destructive" },
      { id: "faq", label: "Frequently asked questions" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "markdown-viewer-online" },
      { lang: "zh", label: "简体中文", path: "zh/markdown-viewer-online" }
    ],
    bodyHtml: `
        <section id="how">
          <h2>Open a local <code>.md</code> file in 3 seconds</h2>
          <ol class="guide-steps">
            <li><strong>Open <a href="app/">wowMD Pro App</a>.</strong> No signup, login, or installation required.</li>
            <li><strong>Drag and drop or pick your local <code>.md</code> / <code>.markdown</code> file.</strong> You can also load the bundled sample document first to explore the interface.</li>
            <li><strong>Read with structure—or switch straight into review.</strong> Use the adaptive outline, fold completed H2 sections, search with match counts, and highlight passages whenever you want to leave review judgments.</li>
          </ol>
          <figure>
            <img src="assets/shots/reader.webp" width="2560" height="1640" loading="lazy" decoding="async" alt="wowMD Pro browser Markdown viewer showing adaptive document outline, syntax-highlighted code, and notes panel">
            <figcaption>wowMD Pro reading a long technical Markdown file locally in the browser with independent scroll panes.</figcaption>
          </figure>
        </section>

        <section id="features">
          <h2>Built for long technical Markdown, not just quick snippets</h2>
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead><tr><th>Capability</th><th>Typical online Markdown viewer</th><th>wowMD Pro (browser-local)</th></tr></thead>
              <tbody>
                <tr><td>File privacy</td><td>Often posts text to a remote server</td><td>100% browser-local; files are never uploaded</td></tr>
                <tr><td>Navigation on 2,000+ word docs</td><td>Single scrolling preview column</td><td>Adaptive heading outline, scroll tracking, H2 folding, full-text search</td></tr>
                <tr><td>Wide tables &amp; code blocks</td><td>Page-wide horizontal overflow</td><td>Inner-scrollable wide tables, syntax highlighting, one-click code copy</td></tr>
                <tr><td>Review &amp; annotations</td><td>None (read-only preview)</td><td>4 typed review marks (Clarify, Dispute, Important, Confirmed) + notes &amp; replacements</td></tr>
                <tr><td>Deliverables</td><td>Basic HTML or raw print</td><td>Offline HTML, Obsidian Reviewed Markdown, Backup JSON, Ticket JSON for AI</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="privacy">
          <h2>Your Markdown never leaves your browser</h2>
          <p>Many "Markdown viewer online" tools upload files to backend servers or require cloud sync accounts. wowMD Pro processes your local <code>.md</code> file strictly inside browser memory, persists optional annotations in browser site data, and never overwrites the original file on disk.</p>
          <p>The entire web application and website are open source under <a href="https://github.com/bg4abs/wowmd-app" target="_blank" rel="noreferrer">Apache-2.0 on GitHub</a>, so you can audit the network boundaries yourself.</p>
        </section>`,
    faqs: [
      {
        q: "Are my local .md files uploaded to a server when I open them in wowMD?",
        a: "No. wowMD Pro reads and renders local Markdown files completely inside your browser. Nothing is uploaded, and your original file on disk is never modified."
      },
      {
        q: "Can I use wowMD Pro as a free online Markdown viewer without creating an account?",
        a: "Yes. No account or sign-in is required, and wowMD Pro is free during beta."
      },
      {
        q: "What if I want to share the rendered Markdown with someone who does not use Markdown?",
        a: "Use HTML export in wowMD Pro to generate a single offline-readable HTML file containing the document, table of contents, styling, highlights, and margin notes."
      }
    ],
    cta: {
      title: "Open your Markdown file now",
      body: "Drag and drop any local .md or .markdown file into wowMD Pro—free during beta, zero uploads, Apache-2.0 open source.",
      primary: { label: "Open wowMD Pro App", href: "app/" },
      secondary: { label: "Compare Export Formats", href: "pro#deliver" }
    },
    related: [
      { label: "Review AI-Generated Markdown & Export Ticket JSON", href: "review-ai-markdown" },
      { label: "Export Reviewed Markdown for Obsidian", href: "obsidian-reviewed-markdown" },
      { label: "GitHub Markdown Folding Guide", href: "github-markdown-folding" },
      { label: "wowMD vs Plannotator, Obsidian & GitHub PR Review", href: "compare" }
    ]
  },
  {
    slug: "review-ai-markdown",
    lang: "en",
    dir: "",
    date: GUIDE_DATE,
    title: "How to Review AI-Generated Markdown (Plans, Specs & SKILL.md) | wowMD",
    headline: "How to Review AI-Generated Markdown Plans, Specs, and Agent Skills",
    description: "Stop rewriting long Claude Code, Cursor, Codex, or ChatGPT Markdown drafts by hand. Annotate passages with four typed review marks and export a structured Ticket JSON work order for precise AI revision.",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "wowMD Pro typed annotations and Ticket JSON export for AI revision",
    breadcrumbParent: { name: "wowMD Pro", href: "pro" },
    breadcrumbLabel: "Review AI-Generated Markdown",
    lead: "AI coding agents and LLMs routinely output 1,500–5,000 word PLAN.md files, product specs, architecture RFCs, and SKILL.md instructions. Reviewing them inside a chat box leads to vague prompts and accidental regressions. wowMD turns human judgment into a structured revision loop.",
    answerLabel: "Short Answer",
    answer: "To review AI-generated Markdown reliably, open the draft locally in wowMD Pro, mark passages with four typed judgments (Clarify needed, Disputed, Important, Confirmed), inspect coverage on the Overall Review Map, and export a Ticket JSON work order. Feed that Ticket JSON back to Claude, ChatGPT, Codex, or Cursor so the model edits only flagged passages while preserving confirmed sections.",
    toc: [
      { id: "problem", label: "Why chat-based feedback breaks on long AI Markdown" },
      { id: "loop", label: "The 4-step structured AI review loop" },
      { id: "ticket", label: "What Ticket JSON looks like (and the revision prompt)" },
      { id: "skills", label: "Iterating agent SKILL.md & workflow instructions" },
      { id: "faq", label: "Frequently asked questions" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "review-ai-markdown" },
      { lang: "zh", label: "简体中文", path: "zh/review-ai-markdown" }
    ],
    bodyHtml: `
        <section id="problem">
          <h2>Why reviewing long AI Markdown in chat fails</h2>
          <p>When an AI agent writes a long implementation plan or product spec, giving feedback in chat usually means typing vague instructions like <em>"fix section 3, keep the auth rules, clarify the migration step."</em> The model frequently drops unmentioned details, rewrites paragraphs you already approved, or misses subtle assumptions buried halfway down the file.</p>
          <p>The fix is separating <strong>human judgment</strong> from <strong>mechanical editing</strong>: you record exact passage-level judgments without mutating the draft, then hand the AI a deterministic work order.</p>
        </section>

        <section id="loop">
          <h2>The 4-step structured AI Markdown review loop</h2>
          <ol class="guide-steps">
            <li><strong>Open the AI draft locally in <a href="app/">wowMD Pro</a>.</strong> Read with the outline, collapse irrelevant H2 sections, and search for critical APIs, constraints, or edge cases.</li>
            <li><strong>Apply four semantic review types—not generic highlight colors:</strong>
              <ul>
                <li><strong>Clarify needed:</strong> Explain this point more clearly without changing its substance.</li>
                <li><strong>Disputed:</strong> Flag a wrong assumption, missing edge case, or risky design choice.</li>
                <li><strong>Important:</strong> Mark non-negotiable invariants or requirements the AI must preserve.</li>
                <li><strong>Confirmed:</strong> Mark verified passages as trusted so the AI leaves them untouched.</li>
              </ul>
            </li>
            <li><strong>Check the Overall Review Map.</strong> See section coverage, review confidence, and risk hotspots so you do not ship a plan with unreviewed sections.</li>
            <li><strong>Export Ticket JSON and run a targeted AI revision pass.</strong> When the AI outputs v2, reopen it in wowMD Pro—annotations automatically re-anchor across versions so you can verify fixes instead of re-reading from scratch.</li>
          </ol>
          <figure>
            <img src="assets/shots/annotate.webp" width="2560" height="1640" loading="lazy" decoding="async" alt="wowMD Pro workspace showing typed annotations (Clarify, Disputed, Important, Confirmed) and Ticket JSON export">
            <figcaption>Passage-level typed review marks with notes and optional suggested replacements in wowMD Pro.</figcaption>
          </figure>
        </section>

        <section id="ticket">
          <h2>Ticket JSON + reusable AI revision prompt</h2>
          <p>Unlike a raw backup file, <strong>Ticket JSON</strong> bundles the full document snapshot, a bilingual type legend, an <code>executionContract</code>, confirmed zones, and every annotation's exact <code>headingPath</code>, <code>quote</code>, <code>prefix</code>/<code>suffix</code> context, reviewer <code>note</code>, and optional <code>suggestedReplacement</code>.</p>
          <pre aria-label="Example Ticket JSON snippet"><code>{
  "type": "dispute",
  "headingPath": ["Architecture", "Data Storage"],
  "quote": "Store user files in a shared cloud bucket by default.",
  "note": "Must remain browser-local; remove cloud bucket assumption.",
  "suggestedReplacement": "Process local files in browser memory without server upload."
}</code></pre>
          <p>Paste the exported Ticket JSON into Claude, ChatGPT, Codex, or Cursor using the ready-made <a href="support#ticket">Ticket JSON revision prompt</a> in our Support Guide. The AI revises only flagged passages and prints a change list keyed by ticket ID.</p>
        </section>

        <section id="skills">
          <h2>Especially effective for agent <code>SKILL.md</code> and prompt specs</h2>
          <p>When iterating agent skills, system prompts, or coding-agent rules, accidental regressions break working behavior. Marking verified constraints as <strong>Confirmed</strong> or <strong>Important</strong> while flagging ambiguous triggers as <strong>Clarify needed</strong> and tool-behavior conflicts as <strong>Disputed</strong> lets you tighten instructions over multiple passes safely.</p>
        </section>`,
    faqs: [
      {
        q: "Does wowMD send my documents to an LLM automatically?",
        a: "No. wowMD runs zero AI analysis inside the app. Your files stay 100% local in the browser, and exporting Ticket JSON to an external AI tool is an explicit, optional step you control."
      },
      {
        q: "What happens to my annotations after the AI generates a revised version?",
        a: "When you open the revised Markdown file in wowMD Pro, cross-version re-anchoring matches quotes and surrounding prefix/suffix context to keep your review marks attached to the right passages."
      },
      {
        q: "How is wowMD different from Plannotator?",
        a: "Plannotator focuses on CLI hooks integrated directly into coding-agent sessions. wowMD is a zero-install, browser-local review workspace for any Markdown file—supporting four typed review judgments, an Overall Review Map, cross-version anchoring, offline HTML export, Obsidian Reviewed Markdown, and Ticket JSON that works with any AI tool."
      }
    ],
    cta: {
      title: "Try the AI Markdown review loop",
      body: "Open an AI-written spec, plan, or SKILL.md locally in wowMD Pro—or explore the bundled sample document.",
      primary: { label: "Open wowMD Pro App", href: "app/" },
      secondary: { label: "Read Ticket JSON Prompt", href: "support#ticket" }
    },
    related: [
      { label: "wowMD vs Plannotator, Obsidian & GitHub PR Review", href: "compare" },
      { label: "Local Markdown Viewer Online (No Upload)", href: "markdown-viewer-online" },
      { label: "Export Reviewed Markdown for Obsidian", href: "obsidian-reviewed-markdown" },
      { label: "wowMD Support & Ticket JSON Prompt", href: "support#ticket" }
    ]
  },
  {
    slug: "obsidian-reviewed-markdown",
    lang: "en",
    dir: "",
    date: GUIDE_DATE,
    title: "Annotate Markdown for Obsidian Without Editing the Source File | wowMD",
    headline: "Annotate Long Markdown and Export Reviewed Copies for Obsidian",
    description: "Keep source Markdown untouched while recording typed highlights and margin notes, then save a separate Obsidian-ready .md file with native review callouts, tags, and YAML properties.",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "wowMD Pro export workspace generating Obsidian-ready reviewed Markdown",
    breadcrumbParent: { name: "wowMD Pro", href: "pro" },
    breadcrumbLabel: "Reviewed Markdown for Obsidian",
    lead: "When you import long research papers, technical specs, or saved web articles into Obsidian, editing the original text directly blurs the line between the author's words and your own judgment. wowMD keeps the source untouched and exports a clean Obsidian-ready reviewed copy.",
    answerLabel: "Short Answer",
    answer: "wowMD Pro lets you read local Markdown files, mark passages with four typed judgments (Clarify needed, Disputed, Important, Confirmed) plus personal notes, and export a brand-new Reviewed Markdown (.md) file formatted with Obsidian-compatible callouts, wowMD tags, and review properties—without ever modifying the original file.",
    toc: [
      { id: "why", label: "Why separate source Markdown from review notes" },
      { id: "output", label: "What Obsidian-ready Reviewed Markdown includes" },
      { id: "steps", label: "Step-by-step Obsidian review workflow" },
      { id: "faq", label: "Frequently asked questions" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "obsidian-reviewed-markdown" },
      { lang: "zh", label: "简体中文", path: "zh/obsidian-reviewed-markdown" }
    ],
    bodyHtml: `
        <section id="why">
          <h2>Why non-destructive review works better for an Obsidian vault</h2>
          <p>Obsidian is outstanding for linking notes and managing a long-term knowledge base, but it is a writing editor first. When reviewing a dense 4,000-word draft or reference doc, inline edits quickly pollute the original text—making it hard to tell what came from the source and what was your critique.</p>
          <p>wowMD acts as a dedicated <strong>review layer</strong> in front of your vault: you inspect structure, attach typed judgments, check coverage on the Overall Review Map, and only move a finished reviewed artifact into Obsidian.</p>
        </section>

        <section id="output">
          <h2>What wowMD exports for Obsidian</h2>
          <ul>
            <li><strong>Original file stays 100% intact:</strong> Save reviewed copy always creates a separate <code>.md</code> successor file.</li>
            <li><strong>Paragraph-level Obsidian callouts:</strong> Your Clarify, Dispute, Important, and Confirmed marks render cleanly as readable callout blocks inside Obsidian without requiring any third-party Obsidian plugin.</li>
            <li><strong>Review tags &amp; properties:</strong> Frontmatter properties and wowMD tags make reviewed documents immediately filterable in Obsidian Search, Dataview, or Bases.</li>
            <li><strong>No silent rewrites:</strong> Exporting reviewed Markdown does not apply suggested replacements or run AI over your text.</li>
          </ul>
          <figure>
            <img src="assets/shots/export.webp" width="2560" height="1640" loading="lazy" decoding="async" alt="wowMD Pro export workspace showing HTML, Reviewed Markdown for Obsidian, Backup JSON, and Ticket JSON">
            <figcaption>Exporting reviewed artifacts from wowMD Pro—choose Reviewed Markdown for Obsidian, offline HTML for people, or Ticket JSON for AI.</figcaption>
          </figure>
        </section>

        <section id="steps">
          <h2>4-step workflow from local Markdown to Obsidian</h2>
          <ol class="guide-steps">
            <li><strong>Open any local <code>.md</code> file in <a href="app/">wowMD Pro</a></strong> (or hand off a public GitHub README from the Chrome extension).</li>
            <li><strong>Mark passages with typed judgments:</strong> tag key concepts as <em>Important</em>, open questions as <em>Clarify needed</em>, suspect claims as <em>Disputed</em>, and verified facts as <em>Confirmed</em>.</li>
            <li><strong>Save Reviewed Copy / Export Reviewed Markdown.</strong> wowMD generates a separate Obsidian-ready <code>.md</code> copy with callouts and review metadata.</li>
            <li><strong>Drop the reviewed <code>.md</code> file into your Obsidian vault.</strong> Your notes, callouts, and tags work natively in Obsidian Reading View and Live Preview.</li>
          </ol>
        </section>`,
    faqs: [
      {
        q: "Does wowMD require an Obsidian community plugin to display review callouts?",
        a: "No. Reviewed Markdown uses standard Obsidian callout syntax, tags, and YAML properties that work out of the box in vanilla Obsidian."
      },
      {
        q: "Does exporting Reviewed Markdown overwrite my source file?",
        a: "Never. wowMD is non-destructive and always writes a new .md copy so your original source file remains untouched."
      },
      {
        q: "Does wowMD replace Obsidian?",
        a: "No. Obsidian is your long-term knowledge base and editor; wowMD is a local-first reading and review layer that feeds clean reviewed documents into your vault."
      }
    ],
    cta: {
      title: "Review a Markdown document for your vault",
      body: "Try wowMD Pro in your browser—100% local, free during beta, and non-destructive.",
      primary: { label: "Open wowMD Pro App", href: "app/" },
      secondary: { label: "Compare wowMD vs Obsidian", href: "compare" }
    },
    related: [
      { label: "wowMD vs Plannotator, Obsidian & GitHub PR Review", href: "compare" },
      { label: "Local Markdown Viewer Online (No Upload)", href: "markdown-viewer-online" },
      { label: "How to Review AI-Generated Markdown", href: "review-ai-markdown" },
      { label: "Explore wowMD Pro Features", href: "pro" }
    ]
  },
  {
    slug: "compare",
    lang: "en",
    dir: "",
    date: GUIDE_DATE,
    title: "wowMD vs Plannotator, Obsidian & GitHub PR Review — Markdown Review Tool Comparison",
    headline: "wowMD vs Plannotator, Obsidian, Typora & GitHub PR Review",
    description: "An honest comparison of Markdown reading and review tools: wowMD, Plannotator, Obsidian, Typora, and GitHub Pull Request review—plus when you should NOT use wowMD.",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "Comparison of wowMD Pro with Plannotator, Obsidian, and GitHub PR Review",
    breadcrumbParent: { name: "wowMD Pro", href: "pro" },
    breadcrumbLabel: "Tool Comparison",
    lead: "Different Markdown tools solve different jobs. Editors help you write, PRs help teams merge code, and coding-agent hooks intercept agent plans in the terminal. Here is where wowMD fits—and when another tool is the better choice.",
    answerLabel: "Short Answer",
    answer: "wowMD is a browser-local, non-destructive Markdown review layer (Apache-2.0) built for reading long Markdown, recording four typed judgments (Clarify, Disputed, Important, Confirmed), tracking coverage with an Overall Review Map, keeping annotations anchored across versions, and exporting offline HTML, Obsidian Reviewed Markdown, or Ticket JSON for any AI tool—with zero installation or cloud upload.",
    toc: [
      { id: "matrix", label: "Side-by-side comparison table" },
      { id: "plannotator", label: "wowMD vs Plannotator (AI plan & spec review)" },
      { id: "obsidian", label: "wowMD vs Obsidian & Typora (review layer vs editor)" },
      { id: "github-pr", label: "wowMD vs GitHub PR Review & Google Docs" },
      { id: "when-not", label: "When you should NOT use wowMD" },
      { id: "faq", label: "Frequently asked questions" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "compare" },
      { lang: "zh", label: "简体中文", path: "zh/compare" }
    ],
    bodyHtml: `
        <section id="matrix">
          <h2>Markdown review tools at a glance</h2>
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>Dimension</th>
                  <th>wowMD Pro</th>
                  <th>Plannotator</th>
                  <th>Obsidian / Typora</th>
                  <th>GitHub PR Review</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Primary job</td><td>Non-destructive Markdown review &amp; delivery layer</td><td>Interactive diff &amp; plan review hooked to coding agents</td><td>Authoring, note-taking &amp; knowledge management</td><td>Team code &amp; docs review on Git branches</td></tr>
                <tr><td>Setup required</td><td>Zero install (runs locally in browser)</td><td>Local CLI / IDE hook installation</td><td>Desktop app install &amp; vault setup</td><td>Git repo, branch, commit &amp; push</td></tr>
                <tr><td>Touches source file?</td><td>Never (non-destructive; exports separate copies)</td><td>Sends feedback loop to agent to edit</td><td>Direct file editing</td><td>Comments live on GitHub PR thread</td></tr>
                <tr><td>Typed review semantics</td><td>4 types: Clarify, Disputed, Important, Confirmed</td><td>Inline comments, delete &amp; replace marks</td><td>Manual highlights / callouts / plugins</td><td>Approve, comment, request changes</td></tr>
                <tr><td>Coverage overview</td><td>Overall Review Map (coverage &amp; risk focus)</td><td>Diff-focused view</td><td>None built-in</td><td>Viewed-file checkboxes</td></tr>
                <tr><td>Cross-version survival</td><td>Automatic quote/context re-anchoring</td><td>Session/diff scoped</td><td>Manual</td><td>Outdated comment collapse on force-push</td></tr>
                <tr><td>Deliverables</td><td>Offline HTML, Obsidian MD, Backup JSON, Ticket JSON</td><td>Structured feedback straight to CLI agent</td><td>Markdown / PDF export</td><td>PR thread on GitHub</td></tr>
                <tr><td>Local-first privacy</td><td>100% browser-local, Apache-2.0 open source</td><td>Local agent workflow</td><td>Local files</td><td>Cloud-hosted (GitHub)</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="plannotator">
          <h2>wowMD vs Plannotator</h2>
          <p><strong>Plannotator</strong> shines when you live inside a CLI coding agent (Claude Code, Codex, Cursor) and want an automatic hook that pauses execution so you can review a plan or diff before the agent proceeds.</p>
          <p><strong>wowMD</strong> is model-agnostic and zero-install: open any local <code>.md</code> file (or public GitHub README) directly in your browser—even from ChatGPT web, Claude web, a teammate's spec, or an Obsidian folder. You get four semantic judgment types, an <strong>Overall Review Map</strong> to spot unreviewed sections, cross-version annotation survival across v1 → v2 → v3 drafts, plus <strong>offline HTML</strong> and <strong>Obsidian Reviewed Markdown</strong> exports alongside <strong>Ticket JSON</strong>.</p>
        </section>

        <section id="obsidian">
          <h2>wowMD vs Obsidian and Typora</h2>
          <p><strong>Obsidian</strong> and <strong>Typora</strong> are authoring environments. They are the right place to write, link, and organize your long-term notes. <strong>wowMD is intentionally not an editor</strong>: you use it when you want to read a dense external or AI-written Markdown document critically without mutating the source, and then export an Obsidian-ready reviewed copy into your vault.</p>
        </section>

        <section id="github-pr">
          <h2>wowMD vs GitHub PR Review and Google Docs</h2>
          <p>Opening a Git branch and Pull Request just to review an AI-generated spec, a local design doc, or a <code>SKILL.md</code> draft adds unnecessary Git noise. Copying Markdown into Google Docs destroys code formatting, tables, and round-trip Markdown fidelity. wowMD keeps everything in native Markdown locally in your browser and exports a clean single-file HTML artifact when non-technical stakeholders need to read your notes.</p>
        </section>

        <section id="when-not">
          <h2>When you should NOT use wowMD</h2>
          <p>We keep wowMD's scope sharp on purpose. Choose another tool if you need:</p>
          <ul>
            <li><strong>Direct prose writing or live Markdown editing:</strong> use Obsidian, Typora, or VS Code.</li>
            <li><strong>Real-time multi-user collaborative commenting in the cloud:</strong> use Google Docs, Notion, or GitHub Pull Requests.</li>
            <li><strong>Private GitHub repository browsing inside the Chrome extension:</strong> the wowMD extension only supports public GitHub README and <code>.md</code> pages.</li>
            <li><strong>Built-in AI auto-rewriting or AI summarization:</strong> wowMD never calls an LLM on your files; AI revision happens only if you choose to export Ticket JSON to your own AI tool.</li>
          </ul>
        </section>`,
    faqs: [
      {
        q: "Can I use wowMD alongside Obsidian and Claude Code or Cursor?",
        a: "Yes—that is the primary workflow. Draft or generate Markdown with Claude Code, Cursor, or your editor, review it locally in wowMD Pro without touching the original, export Ticket JSON for AI revisions, and save a Reviewed Markdown copy into Obsidian."
      },
      {
        q: "Is wowMD open source and free?",
        a: "Yes. The website and wowMD Pro web app are open source under the Apache-2.0 license on GitHub. The Chrome extension is free, and wowMD Pro is free during beta."
      },
      {
        q: "Why does wowMD have four specific review types instead of plain highlight colors?",
        a: "Generic colors lose meaning when you return a week later or hand notes to an AI. Typed marks (Clarify needed, Disputed, Important, Confirmed) encode explicit reviewer intent so both the Overall Review Map and Ticket JSON know what to fix, explain, or leave untouched."
      }
    ],
    cta: {
      title: "See the non-destructive review loop in action",
      body: "Open the bundled sample document or drag in your own local .md file—no install, no signup, 100% browser-local.",
      primary: { label: "Open wowMD Pro App", href: "app/" },
      secondary: { label: "View Source on GitHub", href: "https://github.com/bg4abs/wowmd-app", external: true }
    },
    related: [
      { label: "How to Review AI-Generated Markdown", href: "review-ai-markdown" },
      { label: "Local Markdown Viewer Online (No Upload)", href: "markdown-viewer-online" },
      { label: "Export Reviewed Markdown for Obsidian", href: "obsidian-reviewed-markdown" },
      { label: "GitHub Markdown Folding Guide", href: "github-markdown-folding" }
    ]
  }
];
