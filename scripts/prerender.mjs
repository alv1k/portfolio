import puppeteer from 'puppeteer'
import { createServer } from 'http'
import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { join, extname, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DIST = process.env.PORTFOLIO_DIST || join(__dirname, '..', 'dist')
const PORT = 4173
const BASE = `http://localhost:${PORT}`

const MIME = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
}

const server = createServer((req, res) => {
  const url = new URL(req.url, BASE)
  const pathname = decodeURIComponent(url.pathname)
  let filePath
  if (pathname === '/en' || pathname === '/en/') {
    filePath = join(DIST, 'en', 'index.html')
  } else {
    filePath = join(DIST, pathname === '/' ? 'index.html' : pathname)
    if (pathname.endsWith('/')) filePath = join(filePath, 'index.html')
  }
  try {
    const content = readFileSync(filePath)
    const ext = extname(filePath)
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
    res.end(content)
  } catch {
    const index = readFileSync(join(DIST, 'index.html'))
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.end(index)
  }
})

server.listen(PORT)
console.log(`[prerender] server on ${BASE}`)

const browser = await puppeteer.launch({
  headless: 'new',
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
})
const page = await browser.newPage()

async function prerender(path, outFile) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' })
  await page.waitForSelector('#hero h1')
  await page.waitForSelector('#about')
  await page.waitForSelector('#services')
  await page.waitForSelector('#projects')
  await page.waitForSelector('#skills')
  await page.waitForSelector('#faq')
  await page.waitForSelector('#brief')
  await page.waitForSelector('#contact')
  const html = await page.content()
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, html)
  console.log(`[prerender] ${path} -> ${outFile}`)
}

await prerender('/', join(DIST, 'index.html'))
await prerender('/en/', join(DIST, 'en', 'index.html'))

await browser.close()
server.close()
console.log('[prerender] done')
