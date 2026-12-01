// @vitest-environment jsdom
import { describe, expect, it } from 'vitest'
import { parseImportParams, sanitizeGitHubPageUrl } from './importService'
import { buildCleanHtmlExport } from './exportHtml'
import type { Annotation } from './annotations'

describe('security hardening', () => {
  it('only allows https github.com or raw.githubusercontent.com for pageUrl', () => {
    expect(sanitizeGitHubPageUrl('https://github.com/bg4abs/wowmd-app/blob/main/README.md')).toBe(
      'https://github.com/bg4abs/wowmd-app/blob/main/README.md',
    )
    expect(sanitizeGitHubPageUrl('https://raw.githubusercontent.com/bg4abs/wowmd-app/main/README.md')).toBe(
      'https://raw.githubusercontent.com/bg4abs/wowmd-app/main/README.md',
    )
    expect(sanitizeGitHubPageUrl('https://evil.example/phish')).toBe('')
    expect(sanitizeGitHubPageUrl('javascript:alert(1)')).toBe('')
    expect(sanitizeGitHubPageUrl('http://github.com/bg4abs/wowmd-app')).toBe('')
    expect(sanitizeGitHubPageUrl('https://github.com.evil.example/repo')).toBe('')
  })

  it('drops untrusted pageUrl values during parseImportParams', () => {
    const params = new URLSearchParams({
      source: 'github',
      rawUrl: 'https://raw.githubusercontent.com/bg4abs/wowmd-app/main/README.md',
      pageUrl: 'https://evil.example/fake-github',
    })
    const meta = parseImportParams(params)
    expect(meta.pageUrl).toBe('')
  })

  it('sanitizes annotation color and heading level in HTML export', () => {
    const badAnnotation: Annotation = {
      id: 'a1',
      documentId: 'd1',
      documentFingerprint: 'fp1',
      quote: 'hello',
      prefix: '',
      suffix: '',
      headingPath: [],
      offset: 0,
      type: 'dispute',
      note: 'note',
      suggestedReplacement: '',
      color: 'yellow" onclick="alert(1)' as Annotation['color'],
      legacyColor: null,
      orphaned: false,
      createdAt: '2026-12-01T00:00:00.000Z',
      updatedAt: '2026-12-01T00:00:00.000Z',
    }
    const html = buildCleanHtmlExport({
      title: 'Test <script>alert(1)</script>',
      bodyHtml: '<p><mark data-annotation-id="a1">hello</mark></p>',
      toc: [{ id: 'h1', level: 99, text: 'Heading' }],
      annotations: [badAnnotation],
      labels: {
        currentDocument: 'Doc',
        tableOfContents: 'TOC',
        highlights: 'Highlights',
        highlight: 'Highlight',
        note: 'Note',
        jumpToHighlight: 'Jump',
      },
      generatedAt: new Date('2026-12-01T00:00:00.000Z'),
      fingerprint: 'abc123',
      theme: 'dark',
    })

    expect(html).toContain('class="note note-yellow"')
    expect(html).not.toContain('onclick="alert(1)')
    expect(html).toContain('style="--level:2"')
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
  })
})
