import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const base = process.env.SITE_URL || 'http://127.0.0.1:4174'
if (!['127.0.0.1', 'localhost'].includes(new URL(base).hostname)) {
  throw new Error('This verification writes test ratings; use a local D1 preview only.')
}
const out = path.join(root, 'output', 'playwright', 'ratings')
await fs.mkdir(out, { recursive: true })
const report = []
const post = (payload) => fetch(`${base}/api/ratings`, {
  method: 'POST', headers: { 'content-type': 'application/json', origin: base },
  body: JSON.stringify(payload)
})
const probe = { id: crypto.randomUUID(), rating: 'good', locale: 'en', surface: 'website', page: '/support' }
assert.equal((await post(probe)).status, 200, 'Cloudflare Pages dispatches POST to the ratings handler')
assert.equal((await post(probe)).status, 200, 'Retry acknowledged')
assert.equal((await post({ ...probe, rating: 'invalid' })).status, 400)
report.push({ check: 'real Pages Function + D1 submission', id: probe.id })

const browser = await chromium.launch({ headless: true, channel: 'chrome' })
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  // Keep tests fast while preserving the production eight-second delay contract.
  await context.addInitScript(() => {
    const nativeTimeout = window.setTimeout.bind(window)
    window.setTimeout = (callback, timeout, ...args) => nativeTimeout(callback, timeout === 8000 ? 25 : timeout, ...args)
  })
  const page = await context.newPage()
  await page.goto(`${base}/zh/`, { waitUntil: 'domcontentloaded' })
  const widget = page.locator('wowmd-rating')
  await widget.waitFor({ state: 'visible' })
  await page.getByRole('button', { name: '不错', exact: true }).waitFor()
  assert.ok((await page.evaluate(() => document.body.getBoundingClientRect().bottom)) <= (await widget.boundingBox()).y,
    'Desktop page ends above the prompt')
  const colors = await widget.locator('[data-rating]').evaluateAll((buttons) => buttons.map((b) => getComputedStyle(b).backgroundColor))
  assert.notEqual(colors[0], colors[1], 'Buttons use distinct colors')
  await page.screenshot({ path: path.join(out, 'desktop-zh.png') })
  const response = page.waitForResponse((r) => r.url().endsWith('/api/ratings') && r.request().method() === 'POST')
  await page.getByRole('button', { name: '不错', exact: true }).click()
  assert.equal(await widget.isVisible(), false, 'Click hides immediately')
  assert.equal((await response).status(), 200)
  await page.waitForFunction(() => JSON.parse(localStorage.getItem('wowmd.toolRating.v1'))?.status === 'sent')
  await page.goto(`${base}/app/`, { waitUntil: 'domcontentloaded' })
  assert.equal(await page.locator('wowmd-rating').count(), 0, 'Website vote stays hidden in app')
  await page.reload({ waitUntil: 'domcontentloaded' })
  assert.equal(await page.locator('wowmd-rating').count(), 0, 'Vote stays hidden after refresh')
  report.push({ check: 'optimistic hide + acknowledged storage + shared cross-page suppression', passed: true })

  for (const [lang, question] of [
    ['en', 'How do you like wowMD?'], ['zh', '你觉得 wowMD 怎么样？'],
    ['ja', 'wowMD はいかがですか？'], ['ko', 'wowMD, 어떠셨나요?'],
    ['de', 'Wie gefällt dir wowMD?'], ['fr', 'Que pensez-vous de wowMD ?']
  ]) {
    const localeContext = await browser.newContext({ viewport: { width: 390, height: 844 } })
    await localeContext.addInitScript(() => {
      const nativeTimeout = window.setTimeout.bind(window)
      window.setTimeout = (callback, timeout, ...args) => nativeTimeout(callback, timeout === 8000 ? 25 : timeout, ...args)
    })
    const mobile = await localeContext.newPage()
    await mobile.goto(`${base}/${lang === 'en' ? '' : lang + '/'}privacy`, { waitUntil: 'domcontentloaded' })
    await mobile.locator('wowmd-rating').waitFor({ state: 'visible' })
    assert.equal(await mobile.locator('wowmd-rating p').textContent(), question)
    const bounds = await mobile.locator('wowmd-rating').boundingBox()
    assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= 390 && bounds.y + bounds.height <= 844)
    assert.ok((await mobile.evaluate(() => document.body.getBoundingClientRect().bottom)) <= bounds.y,
      'Mobile body viewport ends above the prompt')
    const buttons = await mobile.locator('wowmd-rating [data-rating]').all()
    for (const button of buttons) assert.ok((await button.boundingBox()).height >= 44)
    assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true)
    if (['de', 'zh'].includes(lang)) await mobile.screenshot({ path: path.join(out, `mobile-${lang}.png`) })
    report.push({ check: `mobile ${lang} translation, bounds and touch targets`, passed: true })
    await localeContext.close()
  }

  const retryContext = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
  await retryContext.addInitScript(() => {
    const nativeTimeout = window.setTimeout.bind(window)
    window.setTimeout = (callback, timeout, ...args) => nativeTimeout(callback, timeout === 8000 ? 25 : timeout, ...args)
  })
  const retryPage = await retryContext.newPage()
  await retryPage.route('**/api/ratings', (route) => route.abort())
  await retryPage.goto(`${base}/app/`, { waitUntil: 'domcontentloaded' })
  await retryPage.locator('wowmd-rating').waitFor({ state: 'visible' })
  // App language changes should update the shared widget without remounting it.
  await retryPage.evaluate(() => { document.documentElement.lang = 'fr' })
  await retryPage.getByRole('button', { name: 'Pas très bien', exact: true }).waitFor()
  await retryPage.screenshot({ path: path.join(out, 'app-desktop.png') })
  await retryPage.getByRole('button', { name: '试用示例' }).click()
  await retryPage.locator('.reader-card').waitFor({ state: 'visible' })
  assert.ok((await retryPage.locator('.reader-card').boundingBox()).y + (await retryPage.locator('.reader-card').boundingBox()).height
    <= (await retryPage.locator('wowmd-rating').boundingBox()).y, 'Reader viewport stays above the dock')
  await retryPage.screenshot({ path: path.join(out, 'reader-desktop.png') })
  await retryPage.setViewportSize({ width: 390, height: 844 })
  await retryPage.screenshot({ path: path.join(out, 'reader-mobile.png') })
  await retryPage.getByRole('button', { name: 'Pas très bien', exact: true }).click()
  const pending = await retryPage.evaluate(() => JSON.parse(localStorage.getItem('wowmd.toolRating.v1')))
  assert.equal(pending.status, 'pending')
  assert.equal(pending.payload.rating, 'not_so_good')
  await retryPage.unroute('**/api/ratings')
  await retryPage.reload({ waitUntil: 'domcontentloaded' })
  await retryPage.waitForFunction(() => JSON.parse(localStorage.getItem('wowmd.toolRating.v1'))?.status === 'sent')
  assert.equal(await retryPage.locator('wowmd-rating').isVisible(), false)
  report.push({ check: 'language change + offline pending vote replay using same ID', id: pending.payload.id })
  await retryContext.close()

  const dismissContext = await browser.newContext()
  await dismissContext.addInitScript(() => {
    const nativeTimeout = window.setTimeout.bind(window)
    window.setTimeout = (callback, timeout, ...args) => nativeTimeout(callback, timeout === 8000 ? 25 : timeout, ...args)
  })
  const dismiss = await dismissContext.newPage()
  await dismiss.goto(`${base}/`, { waitUntil: 'domcontentloaded' })
  await dismiss.locator('wowmd-rating').waitFor({ state: 'visible' })
  await dismiss.getByRole('button', { name: 'Dismiss for now' }).click()
  assert.equal(await dismiss.evaluate(() => sessionStorage.getItem('wowmd.toolRating.dismissed.v1')), '1')
  assert.equal(await dismiss.evaluate(() => localStorage.getItem('wowmd.toolRating.v1')), null)
  report.push({ check: 'close does not record a vote', passed: true })
  await dismissContext.close()
  await context.close()
} finally { await browser.close() }
await fs.writeFile(path.join(out, 'report.json'), JSON.stringify(report, null, 2))
console.log(JSON.stringify(report, null, 2))
