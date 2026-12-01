export const GUIDE_DATE = "2026-12-01";

export const zhGuides = [
  {
    slug: "github-markdown-folding",
    lang: "zh",
    dir: "zh",
    date: GUIDE_DATE,
    title: "GitHub Markdown 折叠指南：details 写法与不改原文折叠阅读 | wowMD",
    headline: "GitHub Markdown 折叠：如何用 details 写法，或在不改原文时折叠长 README",
    description: "用可运行示例讲解如何在 GitHub README 中使用 <details> 和 <summary> 折叠文字与代码块，以及如何在不修改仓库原文的前提下用 wowMD 扩展按 H2 章节折叠阅读长 Markdown。",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "wowMD 扩展在公开 GitHub README 上提供大纲与 H2 折叠按钮",
    breadcrumbParent: { name: "Chrome 扩展", href: "extension" },
    breadcrumbLabel: "GitHub Markdown 折叠",
    lead: "如果你想在自己的 README 里加入折叠块，使用 HTML 的 <details> 和 <summary> 标签即可；如果你想阅读别人的超长开源 README 却无法修改原文，直接在阅读器侧按 H2 章节折叠更高效。",
    answerLabel: "简明结论",
    answer: "GitHub Flavored Markdown 原生支持 <details><summary>标题</summary> 写法（注意 </summary> 后必须保留一个空行才能正确解析内部 Markdown）。若你只是阅读他人的长 README 且不想或不能修改仓库文件，免费的 Apache-2.0 开源插件 wowMD Chrome 扩展可在本地浏览器中直接提供目录大纲与 H2 章节折叠。",
    toc: [
      { id: "choose", label: "写折叠语法 vs 阅读器侧折叠，怎么选" },
      { id: "write", label: "用 details / summary 在 GitHub README 中写折叠块" },
      { id: "read", label: "不修改原文：折叠阅读任意公开 GitHub 长 README" },
      { id: "troubleshooting", label: "常见折叠失败原因与 FAQ" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "github-markdown-folding" },
      { lang: "zh", label: "简体中文", path: "zh/github-markdown-folding" },
      { lang: "ja", label: "日本語", path: "ja/github-markdown-folding" }
    ],
    bodyHtml: `
        <section id="choose">
          <h2>「写折叠」还是「折叠着读」？</h2>
          <dl class="guide-choices">
            <div><dt>你是仓库维护者，希望所有访问者都看到折叠区块</dt><dd><a href="#write">在 Markdown 原文中编写 <code>&lt;details&gt;</code> 与 <code>&lt;summary&gt;</code>。</a>提交后，GitHub 会为所有读者原生渲染折叠块，无需任何插件。</dd></div>
            <div><dt>你在阅读别人写的超长 README 或技术文档</dt><dd><a href="#read">使用 wowMD 阅读器侧折叠。</a>打开公开 GitHub README 或 <code>.md</code> 文件即可获得左侧大纲与 H2 章节一键收起，不需要任何仓库编辑权限。</dd></div>
          </dl>
        </section>

        <section id="write">
          <h2>在 GitHub Markdown 中用 <code>&lt;details&gt;</code> 写折叠区块</h2>
          <p>用 <code>&lt;details&gt;</code> 包裹需要收起的内容，用 <code>&lt;summary&gt;</code> 写点击展开的标题。关键细节：在 <code>&lt;/summary&gt;</code> 之后、<code>&lt;/details&gt;</code> 之前都<strong>保留一个空行</strong>，GitHub 才会把里面的标题、列表、表格和代码块按 Markdown 正常渲染。</p>
          <pre aria-label="GitHub Markdown 折叠代码示例"><code>&lt;details&gt;
&lt;summary&gt;展开安装步骤&lt;/summary&gt;

### 安装步骤

1. 克隆仓库到本地。
2. 安装依赖：

\`\`\`bash
npm install
\`\`\`

&lt;/details&gt;</code></pre>
          <div class="guide-preview">
            <p>直接在当前页面点击测试折叠效果：</p>
            <details>
              <summary>展开安装步骤</summary>
              <h3>安装步骤</h3>
              <ol><li>克隆仓库到本地。</li><li>安装依赖：</li></ol>
              <pre><code>npm install</code></pre>
            </details>
          </div>
          <p>如果需要默认展开，把开始标签写成 <code>&lt;details open&gt;</code>。建议把 <code>&lt;summary&gt;</code> 写成明确说明（例如「展开 macOS 故障排查」），而不是笼统的「查看详情」。</p>
          <p class="guide-reference">参考：<a href="https://docs.github.com/zh/get-started/writing-on-github/working-with-advanced-formatting/organizing-information-with-collapsed-sections" target="_blank" rel="noreferrer">GitHub 官方文档：通过折叠部分来组织信息</a></p>
        </section>

        <section id="read">
          <h2>不改原文，直接折叠阅读长 GitHub README</h2>
          <p>大多数开源项目 README、Changelog 和架构说明并不会为每个章节手动写 <code>&lt;details&gt;</code>。免费的 <a href="extension">wowMD Chrome 扩展</a> 可以把支持的公开 GitHub Markdown 页面切换成结构化阅读视图。</p>
          <ol class="guide-steps">
            <li><strong>安装 wowMD Chrome 扩展。</strong>前往 <a href="https://chromewebstore.google.com/detail/wowmd/lphibgbpadkfdmhilejjcomoomgkkjmh" target="_blank" rel="noreferrer">Chrome 应用商店安装 wowMD</a>（开源免费，不上传任何文档数据）。</li>
            <li><strong>打开任意公开 GitHub 仓库 README 或 <code>.md</code> 文件。</strong>在支持的长文档页面点击 <strong>Better View</strong> 进入阅读模式。</li>
            <li><strong>左侧大纲跳转 + H2 章节折叠。</strong>将已读或暂不关心的 H2 章节收起，宽表格支持内部横向滚动，代码块高亮且支持一键复制。</li>
          </ol>
          <figure>
            <img src="../assets/guides/extension-reader.webp" width="1600" height="860" loading="lazy" decoding="async" alt="wowMD 阅读器打开公开 GitHub README，左侧带目录大纲，正文 H2 标题旁带折叠按钮">
            <figcaption>wowMD Chrome 扩展在不修改仓库文件的前提下，为公开 GitHub README 提供目录大纲与 H2 章节折叠。</figcaption>
          </figure>
          <p>边界说明：扩展专注公开 GitHub 仓库的 README 和 <code>.md</code> / <code>.markdown</code> 文件，不支持私有仓库、Issue、PR 或 Wiki。如果你需要打开本地 <code>.md</code> 文件、做类型化批注、跨版本锚定或导出，可以一键继续进入 <a href="pro">wowMD Pro</a>。</p>
        </section>`,
    faqs: [
      {
        q: "为什么 <details> 里面的 Markdown 标题或代码块没有正确渲染？",
        a: "最常见原因是 </summary> 后面缺少空行，或者把 <details> 写进了代码块反引号内部。在 </summary> 后和 </details> 前各加一行空行即可恢复正常渲染。"
      },
      {
        q: "别人仓库的 README 特别长，没权限修改怎么折叠着看？",
        a: "使用 wowMD Chrome 扩展在本地阅读视图中按 H2 标题折叠章节，并配合自适应目录大纲快速跳转，完全不需要仓库写权限。"
      },
      {
        q: "在 wowMD 里折叠章节会影响其他人在 GitHub 上看到的样式吗？",
        a: "不会。阅读器折叠仅作用于你自己的浏览器本地视图，绝不会修改或提交原仓库文件。"
      }
    ],
    cta: {
      title: "更高效地阅读超长 GitHub README",
      body: "免费安装 Chrome 扩展获得目录大纲与章节折叠，或在 wowMD Pro 中打开本地 Markdown 进行深度审阅与导出。",
      primary: { label: "添加至 Chrome", href: "https://chromewebstore.google.com/detail/wowmd/lphibgbpadkfdmhilejjcomoomgkkjmh", external: true },
      secondary: { label: "了解 wowMD Pro", href: "pro" }
    },
    related: [
      { label: "本地在线 Markdown 阅读器（零上传）", href: "markdown-viewer-online" },
      { label: "如何高效审阅 AI 生成的长 Markdown", href: "review-ai-markdown" },
      { label: "wowMD 对比 Plannotator / Obsidian / GitHub PR", href: "compare" },
      { label: "wowMD Chrome 扩展详情", href: "extension" }
    ]
  },
  {
    slug: "markdown-viewer-online",
    lang: "zh",
    dir: "zh",
    date: GUIDE_DATE,
    title: "在线 Markdown 阅读器（纯本地不上传）：浏览器直接打开 .md 文件 | wowMD",
    headline: "纯本地在线 Markdown 阅读器：浏览器直接打开 .md 文件，绝不上传服务器",
    description: "无需安装客户端、无需注册账号，直接在浏览器本地打开 .md / .markdown 文件。支持自适应大纲、H2 折叠、全文搜索、宽表格内滚、代码高亮及非破坏性类型化批注。",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "wowMD Pro 本地 Markdown 阅读与审阅工作区界面",
    breadcrumbParent: { name: "wowMD Pro", href: "pro" },
    breadcrumbLabel: "本地 Markdown 阅读器",
    lead: "想在浏览器里快速打开一份本地 .md 技术文档、产品 Spec 或 AI 生成的计划书，但又不想把私密文件上传到第三方服务器？wowMD Pro 100% 在本地浏览器运行，且绝不改动你的原始文件。",
    answerLabel: "简明结论",
    answer: "wowMD Pro（wowmd.app/app/）是一款基于 Apache-2.0 开源、Beta 期间完全免费的浏览器本地 Markdown 阅读与审阅工作区。拖入本地 .md 或 .markdown 文件即可获得自适应目录大纲、H2 章节折叠、全文搜索、代码高亮与宽表格横向滚动，并可随时做四种类型化标注与多格式导出，全程零服务器上传、免登录。",
    toc: [
      { id: "how", label: "3 秒在浏览器本地打开 .md 文件" },
      { id: "features", label: "和普通在线 Markdown 预览器有什么区别" },
      { id: "privacy", label: "隐私与数据边界：绝不上传、绝不覆盖原文件" },
      { id: "faq", label: "常见问题" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "markdown-viewer-online" },
      { lang: "zh", label: "简体中文", path: "zh/markdown-viewer-online" }
    ],
    bodyHtml: `
        <section id="how">
          <h2>3 步在浏览器中打开本地 <code>.md</code> 文件</h2>
          <ol class="guide-steps">
            <li><strong>打开 <a href="../app/">wowMD Pro 应用</a>。</strong>无需注册账号，无需下载桌面客户端。</li>
            <li><strong>拖入或选择你的 <code>.md</code> / <code>.markdown</code> 文件。</strong>也可以先点击内置示例文档体验完整阅读与审阅流程。</li>
            <li><strong>按结构高效阅读或直接标注。</strong>用左侧自适应大纲跳转、收起已读 H2 章节、全文搜索关键词，随时划选文本做批注或导出。</li>
          </ol>
          <figure>
            <img src="../assets/shots/reader.webp" width="2560" height="1640" loading="lazy" decoding="async" alt="wowMD Pro 浏览器 Markdown 阅读器展示目录大纲、代码高亮与批注侧栏">
            <figcaption>wowMD Pro 在本地浏览器中渲染长技术文档，大纲、正文与批注面板支持独立滚动。</figcaption>
          </figure>
        </section>

        <section id="features">
          <h2>为长技术文档而生，不只是临时预览器</h2>
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead><tr><th>能力维度</th><th>普通在线 Markdown 预览工具</th><th>wowMD Pro（纯本地浏览器）</th></tr></thead>
              <tbody>
                <tr><td>文档隐私</td><td>常通过后端接口转换或需要云同步</td><td>100% 浏览器本地处理，文件永不上传</td></tr>
                <tr><td>超长文档阅读体验</td><td>单栏无限下拉，容易迷失上下文</td><td>自适应目录大纲、滚动同步、H2 折叠、全文计数搜索</td></tr>
                <tr><td>代码与宽表格</td><td>宽表格撑破版面或整体横向错位</td><td>宽表格内部独立横滚、语法高亮与一键复制代码</td></tr>
                <tr><td>批注与审阅</td><td>仅能阅读，无法记录判断</td><td>4 种语义评审类型（待澄清/有争议/重要/已确认）+ 替换建议</td></tr>
                <tr><td>结果交付</td><td>基础 HTML 或浏览器打印</td><td>离线单文件 HTML、Obsidian 审阅副本、备份 JSON、AI 修订 Ticket JSON</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="privacy">
          <h2>本地优先、开源透明、非破坏性</h2>
          <p>wowMD Pro 仅在你的浏览器内存中解析本地 Markdown 文件，批注与偏好保存在浏览器站点数据中，绝不会回写或覆盖硬盘上的原始 <code>.md</code> 文件。完整前端与应用代码均以 <a href="https://github.com/bg4abs/wowmd-app" target="_blank" rel="noreferrer">Apache-2.0 协议开源在 GitHub</a>，网络边界完全透明可审计。</p>
        </section>`,
    faqs: [
      {
        q: "在 wowMD Pro 打开本地 .md 文件会上传到服务器吗？",
        a: "不会。本地 Markdown 文件完全在你的浏览器内解析和渲染，不经过任何服务器，也不会改动原文件。"
      },
      {
        q: "使用 wowMD Pro 需要注册账号或付费吗？",
        a: "不需要注册账号，Beta 阶段所有核心阅读、批注与导出功能均免费使用。"
      },
      {
        q: "如何把带批注的 Markdown 发给不懂技术的同事或客户看？",
        a: "在 wowMD Pro 中选择「HTML 导出」，即可生成单个离线 HTML 文件，保留目录、排版、高亮和批注，对方用任意浏览器双击即可打开。"
      }
    ],
    cta: {
      title: "立即在浏览器本地打开你的 Markdown",
      body: "拖入任意 .md 或 .markdown 文件即可开始阅读与审阅——零上传、免登录、Apache-2.0 开源。",
      primary: { label: "打开 wowMD Pro 应用", href: "../app/" },
      secondary: { label: "查看 4 种导出格式", href: "pro#deliver" }
    },
    related: [
      { label: "如何高效审阅 AI 生成的 Markdown 并导出 Ticket JSON", href: "review-ai-markdown" },
      { label: "不改原文：导出适配 Obsidian Callouts 的审阅副本", href: "obsidian-reviewed-markdown" },
      { label: "GitHub Markdown 折叠指南", href: "github-markdown-folding" },
      { label: "wowMD 对比 Plannotator / Obsidian / GitHub PR", href: "compare" }
    ]
  },
  {
    slug: "review-ai-markdown",
    lang: "zh",
    dir: "zh",
    date: GUIDE_DATE,
    title: "如何审阅 AI 生成的长 Markdown（Plan / Spec / SKILL.md）与 Ticket JSON 闭环 | wowMD",
    headline: "如何高效审阅 AI 生成的 Markdown 计划书、产品 Spec 与 Agent Skill",
    description: "别再在聊天框里靠模糊提示词反复让 AI 改长文。用 wowMD Pro 本地标注 Claude Code / Cursor / Codex / ChatGPT 生成的 Markdown，导出结构化 Ticket JSON 工单让 AI 精准修订。",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "wowMD Pro 类型化批注与面向 AI 的 Ticket JSON 工单导出",
    breadcrumbParent: { name: "wowMD Pro", href: "pro" },
    breadcrumbLabel: "审阅 AI 生成的 Markdown",
    lead: "用 Claude Code、Cursor、Codex 或 ChatGPT 写出的 PLAN.md、技术设计文档、产品 Spec 和 SKILL.md 动辄两三千字。在对话框里一句句纠偏往往“改一处坏三处”。wowMD 把你的审阅判断沉淀为结构化工单，让 AI 精准返工。",
    answerLabel: "简明结论",
    answer: "审阅 AI 生成的长 Markdown 最稳妥的做法是：把草稿拖入本地浏览器工具 wowMD Pro，用四种语义类型（待澄清、有争议、重要、已确认）逐段记录判断与替换建议，通过「总体审阅地图」检查覆盖率，最后导出 Ticket JSON 工单交给 Claude / ChatGPT / Cursor 执行精确修订——未标注与已确认区域保持原样不回退。",
    toc: [
      { id: "problem", label: "为什么直接在聊天框里改长 Markdown 容易越改越乱" },
      { id: "loop", label: "4 步建立 AI Markdown 精准审阅闭环" },
      { id: "ticket", label: "Ticket JSON 工单长什么样（附配套提示词）" },
      { id: "skills", label: "高频场景：迭代 Agent SKILL.md 与工作流指令" },
      { id: "faq", label: "常见问题" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "review-ai-markdown" },
      { lang: "zh", label: "简体中文", path: "zh/review-ai-markdown" }
    ],
    bodyHtml: `
        <section id="problem">
          <h2>为什么在聊天框里“口头审阅”长文档效率低？</h2>
          <p>当 AI 输出一份 3,000 字的实现方案或需求文档时，你在对话框里输入「第三节太笼统、权限逻辑不对、但数据模型那段保留」，模型常常会顺手改写你本来已经认可的段落，或者漏掉藏在表格里的假设错误。</p>
          <p>更可靠的协作方式是<strong>人负责精准判断，AI 负责机械修改</strong>：在不改动原文的前提下，把每处意见精准锚定到对应段落与上下文，导出结构化工单交回 AI。</p>
        </section>

        <section id="loop">
          <h2>4 步走完 AI Markdown 审阅修订闭环</h2>
          <ol class="guide-steps">
            <li><strong>在 <a href="../app/">wowMD Pro</a> 中打开 AI 输出的 <code>.md</code> 草稿。</strong>用目录大纲俯瞰结构，折叠已看过的 H2 章节，用全文搜索快速定位核心接口或约束条件。</li>
            <li><strong>用 4 种语义评审类型标记段落（而不只是换高亮颜色）：</strong>
              <ul>
                <li><strong>待澄清（Clarify needed）：</strong>表述模糊，需要补充说明但不要改掉原意。</li>
                <li><strong>有争议（Disputed）：</strong>存在错误假设、遗漏边界条件或设计风险，需要修正。</li>
                <li><strong>重要（Important）：</strong>不可妥协的架构约束或核心要点，必须保留并强调。</li>
                <li><strong>已确认（Confirmed）：</strong>已人工核实无误，AI 修订时不得擅自改动。</li>
              </ul>
            </li>
            <li><strong>用「总体审阅地图（Overall Review Map）」查漏补缺。</strong>一眼看清各章节审阅覆盖度、争议集中区与风险焦点，避免漏审关键模块。</li>
            <li><strong>导出 Ticket JSON 交回 AI 改稿，再打开 v2 复审。</strong>新版本导入 wowMD Pro 后，原有标注会依据引用文本与前后文自动跨版本重锚定，让你聚焦验证改动结果。</li>
          </ol>
          <figure>
            <img src="../assets/shots/annotate.webp" width="2560" height="1640" loading="lazy" decoding="async" alt="wowMD Pro 界面展示四种类型化高亮标注、批注侧栏与导出 Ticket JSON 按钮">
            <figcaption>在 wowMD Pro 中用四种评审类型标注段落，附加审阅备注与可选的替换建议。</figcaption>
          </figure>
        </section>

        <section id="ticket">
          <h2>Ticket JSON 结构示例与配套修订提示词</h2>
          <p>不同于用于数据恢复的备份 JSON，<strong>Ticket JSON</strong> 专为 AI 和编辑执行设计：包含完整文档快照、中英双语类型说明、<code>executionContract</code> 执行契约、已确认保护区，以及每条批注的 <code>headingPath</code>、<code>quote</code>、前后文和 <code>suggestedReplacement</code>。</p>
          <pre aria-label="Ticket JSON 示例片段"><code>{
  "type": "dispute",
  "headingPath": ["架构设计", "数据存储"],
  "quote": "默认将用户文件同步到云端对象存储。",
  "note": "必须保持纯浏览器本地处理，移除云端存储假设。",
  "suggestedReplacement": "本地文件仅在浏览器内存中解析，绝不上传服务器。"
}</code></pre>
          <p>导出后，直接复制 <a href="support#ticket">支持指南中的现成 Ticket JSON 提示词</a>，连同 JSON 一起粘贴给 Claude、ChatGPT、Codex 或 Cursor，即可让 AI 严格按工单逐条修改并输出变更清单。</p>
        </section>

        <section id="skills">
          <h2>特别适合迭代 Agent <code>SKILL.md</code> 与提示词规范</h2>
          <p>调试 Agent Skill 时，最怕修一个触发条件却把原本跑通的安全约束改坏。用 <strong>已确认 / 重要</strong> 锁定已验证规则，用 <strong>有争议 / 待澄清</strong> 标注工具冲突与模糊步骤，再通过 Ticket JSON 迭代，能让 Skill 调优变成可控、可追溯的工程闭环。</p>
        </section>`,
    faqs: [
      {
        q: "wowMD 会在后台调用大模型分析我的文档吗？",
        a: "不会。wowMD 本身不包含任何内置 AI 分析或云端调用。是否导出 Ticket JSON 以及交给哪个外部 AI 工具，完全由你自主决定。"
      },
      {
        q: "AI 改完输出第二版 Markdown 后，我之前的批注会丢吗？",
        a: "不会轻易丢失。在 wowMD Pro 中打开更新后的文档时，系统会利用选中引文与前后文指纹自动跨版本重锚定，无法自动匹配的条目也可通过查找手动恢复。"
      },
      {
        q: "wowMD 和 Plannotator 有什么区别？",
        a: "Plannotator 侧重通过本地 CLI Hook 深度嵌入终端 Coding Agent 的计划审批流程；wowMD 是零安装的纯浏览器本地审阅工作区，适配任意来源的 Markdown（含 Web 端 AI 输出、本地文档、GitHub README），并提供总体审阅地图、跨版本锚定、离线 HTML 和 Obsidian 导出。"
      }
    ],
    cta: {
      title: "立刻体验 AI Markdown 审阅修订闭环",
      body: "拖入你刚生成的 PLAN.md、产品 Spec 或 SKILL.md，100% 本地运行，Beta 期间免费。",
      primary: { label: "打开 wowMD Pro 应用", href: "../app/" },
      secondary: { label: "复制 Ticket JSON 提示词", href: "support#ticket" }
    },
    related: [
      { label: "wowMD 对比 Plannotator / Obsidian / GitHub PR", href: "compare" },
      { label: "纯本地在线 Markdown 阅读器（零上传）", href: "markdown-viewer-online" },
      { label: "导出适配 Obsidian Callouts 的审阅副本", href: "obsidian-reviewed-markdown" },
      { label: "wowMD 支持指南与 Ticket JSON 提示词", href: "support#ticket" }
    ]
  },
  {
    slug: "obsidian-reviewed-markdown",
    lang: "zh",
    dir: "zh",
    date: GUIDE_DATE,
    title: "不改原文标注 Markdown 并导出 Obsidian Callouts 审阅副本 | wowMD",
    headline: "不破坏原文件：为长 Markdown 做批注并导出 Obsidian 审阅副本",
    description: "在浏览器本地阅读和标注长 Markdown，保持源文件完全不变，一键导出带 Obsidian 原生 Callouts、标签与 Frontmatter 属性的全新 .md 审阅副本。",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "wowMD Pro 导出适配 Obsidian 的已审阅 Markdown 副本",
    breadcrumbParent: { name: "wowMD Pro", href: "pro" },
    breadcrumbLabel: "Obsidian 审阅副本导出",
    lead: "把长篇研究报告、开源文档或 AI 整理的资料放进 Obsidian 知识库时，直接在原文里改字很容易混淆“原作者写了什么”和“我自己的判断”。wowMD 帮你把审阅层独立出来，再输出干净的 Obsidian 审阅副本。",
    answerLabel: "简明结论",
    answer: "在 wowMD Pro 中打开本地 Markdown 后，你可以用四种语义类型（待澄清、有争议、重要、已确认）做划词批注，然后一键导出全新的「已审阅 Markdown（Reviewed Markdown）」文件——自动生成 Obsidian 原生可读的段落级 Callouts、wowMD 标签和 Frontmatter 属性，且绝不覆盖原文件、无需安装任何 Obsidian 第三方插件。",
    toc: [
      { id: "why", label: "为什么把“审阅层”和 Obsidian 原文件分开更好" },
      { id: "output", label: "导出的 Obsidian 审阅副本包含哪些内容" },
      { id: "steps", label: "4 步把审阅结果沉淀到 Obsidian 知识库" },
      { id: "faq", label: "常见问题" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "obsidian-reviewed-markdown" },
      { lang: "zh", label: "简体中文", path: "zh/obsidian-reviewed-markdown" }
    ],
    bodyHtml: `
        <section id="why">
          <h2>为什么要做“非破坏性审阅”再入库 Obsidian？</h2>
          <p>Obsidian 是顶级的双链知识库与写作工具，但当你精读一份 4,000 字的外部文档或技术方案时，边读边改原文件会让原文与批注混在一起，日后回看既难溯源也不敢直接引用。</p>
          <p>wowMD 充当 Obsidian 之前的<strong>专用审阅层</strong>：你先结构化精读、记录四种类型化判断、用总体审阅地图核对重点，最后只把清晰的审阅副本放进 Vault。</p>
        </section>

        <section id="output">
          <h2>Obsidian 审阅副本（Reviewed Markdown）包含什么？</h2>
          <ul>
            <li><strong>绝不改动源文件：</strong>始终生成一份新的 <code>.md</code> 副本，原文件字节级不变。</li>
            <li><strong>原生 Obsidian Callouts：</strong>四种评审类型的标注与笔记自动转换为 Obsidian 原生 Callout 区块，无需安装额外社区插件即可优雅渲染。</li>
            <li><strong>内置审阅标签与属性：</strong>自动写入 Frontmatter 属性与 wowMD 标签，方便在 Obsidian 搜索、Dataview 或属性视图中快速聚合筛选。</li>
            <li><strong>零黑盒改写：</strong>导出过程不会擅自应用替换建议，也不会调用 AI 改写你的文本。</li>
          </ul>
          <figure>
            <img src="../assets/shots/export.webp" width="2560" height="1640" loading="lazy" decoding="async" alt="wowMD Pro 导出工作区，支持 HTML、Obsidian 已审阅 Markdown、备份 JSON 与 Ticket JSON">
            <figcaption>在 wowMD Pro 导出工作区按目标读者选择输出：给 Obsidian 选已审阅 Markdown，给人看选离线 HTML，给 AI 选 Ticket JSON。</figcaption>
          </figure>
        </section>

        <section id="steps">
          <h2>4 步完成从本地 Markdown 到 Obsidian 知识库</h2>
          <ol class="guide-steps">
            <li><strong>在 <a href="../app/">wowMD Pro</a> 打开本地 <code>.md</code> 文件</strong>（或从 Chrome 扩展把公开 GitHub README 带入 Pro）。</li>
            <li><strong>划选关键段落并打上语义标记：</strong>核心观点标「重要」、疑问标「待澄清」、存疑论断标「有争议」、已验证结论标「已确认」。</li>
            <li><strong>保存审阅副本 / 导出已审阅 Markdown。</strong>立即获得一份带 Callouts 与审阅属性的独立 <code>.md</code> 文件。</li>
            <li><strong>将新副本移入 Obsidian Vault。</strong>在 Obsidian 阅读模式与实时预览中直接呈现清晰标注与可检索标签。</li>
          </ol>
        </section>`,
    faqs: [
      {
        q: "在 Obsidian 里查看 wowMD 导出的审阅副本需要装插件吗？",
        a: "不需要。导出的文件采用 Obsidian 原生支持的 Callout 语法、标准标签与 YAML Frontmatter 属性，开箱即用。"
      },
      {
        q: "保存审阅副本会覆盖我原来的 Markdown 文件吗？",
        a: "不会。wowMD 严格遵循非破坏性原则，永远生成一个新的 .md 文件，绝不回写原文件。"
      },
      {
        q: "wowMD 是要替代 Obsidian 吗？",
        a: "不是。Obsidian 负责长期知识库管理与写作；wowMD 负责在入库前对长 Markdown 进行结构化精读与类型化审阅。"
      }
    ],
    cta: {
      title: "为你的 Obsidian 知识库审阅下一份长文档",
      body: "无需安装与注册，直接在浏览器本地打开 .md 文件，体验非破坏性标注与 Obsidian 副本导出。",
      primary: { label: "打开 wowMD Pro 应用", href: "../app/" },
      secondary: { label: "对比 wowMD 与 Obsidian", href: "compare" }
    },
    related: [
      { label: "wowMD 对比 Plannotator / Obsidian / GitHub PR", href: "compare" },
      { label: "纯本地在线 Markdown 阅读器（零上传）", href: "markdown-viewer-online" },
      { label: "如何高效审阅 AI 生成的 Markdown", href: "review-ai-markdown" },
      { label: "探索 wowMD Pro 完整功能", href: "pro" }
    ]
  },
  {
    slug: "compare",
    lang: "zh",
    dir: "zh",
    date: GUIDE_DATE,
    title: "wowMD 对比 Plannotator、Obsidian、Typora 与 GitHub PR：Markdown 审阅工具怎么选",
    headline: "wowMD 对比 Plannotator、Obsidian、Typora 与 GitHub PR Review",
    description: "客观对比 wowMD、Plannotator、Obsidian、Typora 与 GitHub PR Review 在本地 Markdown 阅读、AI 计划审阅、批注锚定与导出交付上的差异，并明确说明什么时候不该用 wowMD。",
    ogImage: "https://wowmd.app/assets/og-card.jpg",
    ogImageAlt: "wowMD 与 Plannotator、Obsidian、GitHub PR Review 功能对比",
    breadcrumbParent: { name: "wowMD Pro", href: "pro" },
    breadcrumbLabel: "工具对比",
    lead: "不同的 Markdown 工具解决的是不同环节的问题：编辑器用来写作，GitHub PR 用来团队合并代码，CLI Hook 用来拦截终端 Agent 计划。下面这份对比帮你一眼判断 wowMD 适合什么场景，以及什么时候应该选别的工具。",
    answerLabel: "简明结论",
    answer: "wowMD 是一款 Apache-2.0 开源、纯浏览器本地运行的非破坏性 Markdown 审阅层：无需安装或上传云端，即可阅读长文档、用 4 种语义类型（待澄清/有争议/重要/已确认）做标注、通过总体审阅地图查漏补缺、跨版本保留锚定，并按需导出离线 HTML、Obsidian 审阅副本或任意 AI 通用的 Ticket JSON 工单。",
    toc: [
      { id: "matrix", label: "核心能力横向对比表" },
      { id: "plannotator", label: "wowMD vs Plannotator（AI 计划与文档审阅）" },
      { id: "obsidian", label: "wowMD vs Obsidian / Typora（审阅层 vs 编辑器）" },
      { id: "github-pr", label: "wowMD vs GitHub PR Review / 飞书文档 / Google Docs" },
      { id: "when-not", label: "什么时候你不应该用 wowMD" },
      { id: "faq", label: "常见问题" }
    ],
    alternates: [
      { lang: "en", label: "English", path: "compare" },
      { lang: "zh", label: "简体中文", path: "zh/compare" }
    ],
    bodyHtml: `
        <section id="matrix">
          <h2>主流 Markdown 阅读与审阅工具横向对比</h2>
          <div class="guide-table-wrap">
            <table class="guide-table">
              <thead>
                <tr>
                  <th>对比维度</th>
                  <th>wowMD Pro</th>
                  <th>Plannotator</th>
                  <th>Obsidian / Typora</th>
                  <th>GitHub PR Review</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>核心定位</td><td>非破坏性 Markdown 审阅与交付层</td><td>绑定 Coding Agent 的交互式计划/Diff 审阅</td><td>写作编辑与个人知识库管理</td><td>基于 Git 分支的团队代码与文档评审</td></tr>
                <tr><td>使用门槛</td><td>零安装，浏览器本地直接打开</td><td>需配置本地 CLI / IDE Hook</td><td>需安装桌面客户端与配置库</td><td>需建分支、Commit、Push 并开 PR</td></tr>
                <tr><td>是否修改原文件</td><td>绝不修改原文（导出独立副本）</td><td>将反馈回传 Agent 直接改写</td><td>直接编辑原文件</td><td>评论附着在 GitHub PR 页面</td></tr>
                <tr><td>语义评审类型</td><td>4 种：待澄清、有争议、重要、已确认</td><td>行内评论、删除与替换标记</td><td>手动高亮或依赖社区插件</td><td>Comment / Approve / Request changes</td></tr>
                <tr><td>审阅覆盖视图</td><td>总体审阅地图（覆盖度与风险焦点）</td><td>偏向 Diff 视图</td><td>无内置审阅覆盖统计</td><td>仅文件级已读勾选</td></tr>
                <tr><td>跨版本批注存活</td><td>支持按引文与前后文自动重锚定</td><td>偏向单次会话 Diff</td><td>需手动维护</td><td>强推后旧评论容易折叠失效</td></tr>
                <tr><td>导出与交付</td><td>离线 HTML、Obsidian MD、备份 JSON、Ticket JSON</td><td>结构化反馈直接回传 CLI Agent</td><td>Markdown / PDF 导出</td><td>留在 GitHub PR 线程内</td></tr>
                <tr><td>隐私与开源</td><td>100% 浏览器本地，Apache-2.0 开源</td><td>本地 Agent 工作流</td><td>本地文件</td><td>云端托管（GitHub）</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="plannotator">
          <h2>wowMD vs Plannotator</h2>
          <p><strong>Plannotator</strong> 非常适合深度绑定终端 Coding Agent（如 Claude Code、Codex、Cursor）的开发者，可以在 Agent 执行前通过本地 Hook 自动拉起计划/Diff 审批界面。</p>
          <p><strong>wowMD</strong> 则强调<strong>零安装、不绑定特定 AI 平台、覆盖完整审阅交付链</strong>：无论是网页版 ChatGPT/Claude 生成的长 Spec、同事发来的本地 <code>.md</code> 方案，还是 GitHub 开源 README，拖进浏览器即可开始审阅。它额外提供<strong>总体审阅地图</strong>、多轮改稿的<strong>跨版本锚定存活</strong>，以及给人看的<strong>离线 HTML</strong>、给知识库的<strong>Obsidian 审阅副本</strong>和通用 <strong>Ticket JSON</strong>。</p>
        </section>

        <section id="obsidian">
          <h2>wowMD vs Obsidian / Typora</h2>
          <p><strong>Obsidian</strong> 和 <strong>Typora</strong> 是优秀的写作与知识管理工具；<strong>wowMD 刻意不做编辑器</strong>。它们是上下游互补关系：当你面对一份很长的外部文档或 AI 草稿、不想污染源文件时，先在 wowMD 里结构化阅读和批注，再把已审阅 Markdown 副本放进 Obsidian 长期沉淀。</p>
        </section>

        <section id="github-pr">
          <h2>wowMD vs GitHub PR Review 与在线云文档</h2>
          <p>为了一份临时 AI 设计方案或本地 <code>SKILL.md</code> 专门建分支提 PR 太重；把 Markdown 复制到 Google Docs / 飞书文档又会破坏代码块、表格和 Markdown 原生结构。wowMD 让你全程留在本地原生 Markdown 里完成审阅，需要发给非技术同事时再一键导出带目录与批注的单文件离线 HTML。</p>
        </section>

        <section id="when-not">
          <h2>什么时候你不应该用 wowMD？</h2>
          <p>我们坚持克制的产品边界。如果你需要以下能力，请选择更合适的工具：</p>
          <ul>
            <li><strong>直接撰写、大幅改写 Markdown 正文：</strong>用 Obsidian、Typora 或 VS Code。</li>
            <li><strong>多人云端实时协同评论与审批流：</strong>用 GitHub Pull Requests、Notion 或在线协作文档。</li>
            <li><strong>用 Chrome 扩展阅读私有 GitHub 仓库或 PR/Issue：</strong>wowMD 扩展目前仅支持公开 GitHub 仓库 README 和 <code>.md</code> 文件页。</li>
            <li><strong>一键内置 AI 自动总结或自动重写：</strong>wowMD 不会在应用内对你的文档跑 AI；仅在你主动导出 Ticket JSON 给外部 AI 时才发生 AI 协作。</li>
          </ul>
        </section>`,
    faqs: [
      {
        q: "wowMD 可以和 Obsidian、Claude Code、Cursor 配合使用吗？",
        a: "完全可以，这正是 wowMD 的典型用法：用 AI 工具或编辑器生成草稿 -> 在 wowMD Pro 本地非破坏性审阅 -> 导出 Ticket JSON 让 AI 精准修订 -> 将最终审阅副本导出到 Obsidian 归档。"
      },
      {
        q: "wowMD 是开源和免费的吗？",
        a: "是的。网站与 wowMD Pro Web 应用均已在 GitHub 以 Apache-2.0 协议开源；Chrome 扩展免费，wowMD Pro 在 Beta 期间免费使用。"
      },
      {
        q: "为什么 wowMD 强调四种语义评审类型，而不是普通彩色高亮？",
        a: "普通颜色高亮在一周后很难回忆当时意图，也无法直接指挥 AI 改稿。四种语义类型（待澄清、有争议、重要、已确认）把审阅结论结构化，既能驱动总体审阅地图，也能让 Ticket JSON 明确告诉 AI 哪里该改、哪里该解释、哪里绝不能动。"
      }
    ],
    cta: {
      title: "亲自试一试非破坏性 Markdown 审阅",
      body: "直接打开内置示例文档，或拖入你的本地 .md 文件——零安装、免注册、100% 浏览器本地处理。",
      primary: { label: "打开 wowMD Pro 应用", href: "../app/" },
      secondary: { label: "在 GitHub 查看源码", href: "https://github.com/bg4abs/wowmd-app", external: true }
    },
    related: [
      { label: "如何高效审阅 AI 生成的长 Markdown", href: "review-ai-markdown" },
      { label: "纯本地在线 Markdown 阅读器（零上传）", href: "markdown-viewer-online" },
      { label: "导出适配 Obsidian Callouts 的审阅副本", href: "obsidian-reviewed-markdown" },
      { label: "GitHub Markdown 折叠指南", href: "github-markdown-folding" }
    ]
  }
];
