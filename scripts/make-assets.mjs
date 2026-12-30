import puppeteer from 'puppeteer'
import { mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'
import { translations } from '../src/i18n.js'
import { projects } from '../src/data/projects.js'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const PUBLIC = join(ROOT, 'public')

const esc = (s = '') => String(s)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')

function ogHtml(t, lang) {
  const isRu = lang === 'ru'
  return `<!DOCTYPE html>
<html lang="${lang}">
<head><meta charset="utf-8" /><style>
  * { box-sizing: border-box; }
  body {
    margin: 0; width: 1200px; height: 630px; overflow: hidden;
    background: radial-gradient(circle at 15% 15%, #2a1458 0%, #0a0a0f 55%, #071c24 100%);
    color: #f4f4ff; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
    display: flex; align-items: center; justify-content: center;
  }
  .card { width: 1080px; padding: 56px 64px; border: 1px solid rgba(124,58,237,.35); border-radius: 36px; background: rgba(18,18,26,.82); }
  .brand { font-size: 24px; color: #a78bfa; font-weight: 700; letter-spacing: .02em; margin-bottom: 28px; }
  h1 { font-size: 62px; line-height: 1.08; margin: 0 0 18px; font-weight: 800;
       background: linear-gradient(135deg, #a78bfa, #22d3ee 60%, #f472b6);
       -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
  .role { font-size: 30px; font-weight: 600; margin: 0 0 16px; color: #e9e9f5; }
  .tagline { font-size: 21px; color: #a0a0b8; margin: 0 0 32px; max-width: 900px; }
  .tags { display: flex; gap: 12px; flex-wrap: wrap; }
  .tag { padding: 10px 18px; border-radius: 999px; font-size: 19px; font-weight: 600;
         background: rgba(6,182,212,.12); border: 1px solid rgba(6,182,212,.35); color: #67e8f9; }
  .foot { margin-top: 34px; display: flex; justify-content: space-between; font-size: 20px; color: #9d9daf; }
</style></head>
<body>
  <div class="card">
    <div class="brand">/alena.dev</div>
    <h1>${esc(t.hero.h1)}</h1>
    <p class="role">${esc(t.hero.role)}</p>
    <p class="tagline">${esc(t.hero.tagline)}</p>
    <div class="tags">
      <span class="tag">${isRu ? 'Telegram-боты' : 'Telegram bots'}</span>
      <span class="tag">${isRu ? 'Веб-сервисы и API' : 'Web services & APIs'}</span>
      <span class="tag">${isRu ? 'AI-автоматизация' : 'AI automation'}</span>
      <span class="tag">${isRu ? 'Парсинг данных' : 'Data scraping'}</span>
    </div>
    <div class="foot">
      <span>${isRu ? 'portfolio.tiinservice.online' : 'portfolio.tiinservice.online/en/'}</span>
      <span>${isRu ? 'от 10 000 ₽ · оценка за день' : 'from $600 · estimate in a day'}</span>
    </div>
  </div>
</body></html>`
}

function pdfHtml(t, lang, projArr) {
  const isRu = lang === 'ru'
  const contact = t.contact
  return `<!DOCTYPE html>
<html lang="${lang}">
<head><meta charset="utf-8" /><style>
  * { box-sizing: border-box; }
  body { margin: 0; color: #161622; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif; font-size: 11px; line-height: 1.5; }
  header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #7c3aed; padding-bottom: 14px; margin-bottom: 18px; }
  h1 { margin: 0 0 4px; font-size: 24px; }
  .role { color: #5b21b6; font-weight: 700; font-size: 13px; margin: 0 0 4px; }
  .tagline { color: #55556a; margin: 0; max-width: 430px; }
  .contacts { text-align: right; font-size: 10.5px; color: #444458; line-height: 1.6; }
  h2 { font-size: 14px; margin: 18px 0 8px; color: #5b21b6; text-transform: uppercase; letter-spacing: .04em; }
  table { width: 100%; border-collapse: collapse; }
  .services td { border: 1px solid #e2e2ef; padding: 8px 10px; vertical-align: top; }
  .services td:first-child { width: 30%; font-weight: 700; }
  .services .price { color: #0e7490; font-weight: 700; white-space: nowrap; }
  .steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
  .step { background: #f4f2ff; border-radius: 6px; padding: 8px; font-size: 10px; }
  .step b { display: block; margin-bottom: 2px; color: #5b21b6; }
  .project { border: 1px solid #e2e2ef; border-radius: 6px; padding: 9px 11px; margin-bottom: 6px; page-break-inside: avoid; }
  .project .name { font-weight: 700; font-size: 11.5px; }
  .project .sub { color: #66667d; font-size: 10px; margin: 1px 0 4px; }
  .project .res { margin: 0 0 4px; }
  .project .stack { color: #5b21b6; font-size: 9.5px; }
  .foot { margin-top: 16px; border-top: 1px solid #e2e2ef; padding-top: 9px; color: #66667d; font-size: 9.5px; display: flex; justify-content: space-between; gap: 12px; }
  .avoid { page-break-inside: avoid; }
</style></head>
<body>
  <header>
    <div>
      <h1>${esc(t.hero.h1)}</h1>
      <p class="role">${esc(t.hero.role)}</p>
      <p class="tagline">${esc(t.hero.tagline)}</p>
    </div>
    <div class="contacts">
      <div><b>${isRu ? 'Сайт' : 'Website'}:</b> portfolio.tiinservice.online${lang === 'en' ? '/en/' : ''}</div>
      <div><b>Telegram:</b> @al_v1k</div>
      <div><b>WhatsApp:</b> +7 914 236-42-78</div>
      <div><b>Email:</b> alekseevaalena442@gmail.com</div>
    </div>
  </header>

  <h2>${esc(t.services.title)}</h2>
  <table class="services">
    ${t.services.items.map((item) => `
      <tr>
        <td>${esc(item.title)}<br><span class="price">${esc(item.price)}</span></td>
        <td>${esc(item.desc)}<br><span style="color:#66667d">${esc(item.includes.join(' · '))}</span></td>
      </tr>`).join('')}
  </table>
  <p style="color:#66667d; margin:6px 0 0">${esc(t.services.note)}</p>

  <div class="avoid">
    <h2>${esc(t.process.title)}</h2>
    <div class="steps">
      ${t.process.steps.map((s, i) => `<div class="step"><b>${i + 1}. ${esc(s.title)}</b>${esc(s.desc)}</div>`).join('')}
    </div>
  </div>

  <h2>${esc(t.projects.title)}</h2>
  ${projArr.map((p) => {
    const c = p[lang] || p.ru
    return `<div class="project">
      <div class="name">${esc(c.title)} — <span style="font-weight:400">${esc(c.subtitle)}</span></div>
      <p class="res">${esc(c.result || c.description)}</p>
      <div class="stack">${esc(p.stack.join(' · '))}</div>
    </div>`
  }).join('')}

  <div class="foot">
    <span>${esc(contact.subtitle)}</span>
    <span>portfolio.tiinservice.online${lang === 'en' ? '/en/' : ''}</span>
  </div>
</body></html>`
}

mkdirSync(PUBLIC, { recursive: true })
const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--disable-setuid-sandbox'] })
const page = await browser.newPage()

for (const lang of ['ru', 'en']) {
  const t = translations[lang]

  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 })
  await page.setContent(ogHtml(t, lang), { waitUntil: 'load' })
  const ogPath = join(PUBLIC, lang === 'en' ? 'og-image-en.jpg' : 'og-image.jpg')
  await page.screenshot({ path: ogPath, type: 'jpeg', quality: 88 })
  console.log('[assets] og:', ogPath)

  await page.setViewport({ width: 1240, height: 1754, deviceScaleFactor: 1 })
  await page.setContent(pdfHtml(t, lang, projects), { waitUntil: 'load' })
  const pdfPath = join(PUBLIC, lang === 'en' ? 'presentation-en.pdf' : 'presentation.pdf')
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: { top: '14mm', bottom: '14mm', left: '14mm', right: '14mm' },
  })
  console.log('[assets] pdf:', pdfPath)
}

await browser.close()
console.log('[assets] done')
