import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const serverEntry = path.join(root, 'dist-ssr', 'entry-server.js')
const { render, routes } = await import(pathToFileURL(serverEntry).href)
const rawTemplate = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
const template = stripDefaultMetadata(rawTemplate)

function stripDefaultMetadata(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta\s+name="description"[^>]*>/g, '')
    .replace(/<meta\s+property="og:[^"]*"[^>]*>/g, '')
    .replace(/<meta\s+name="twitter:[^"]*"[^>]*>/g, '')
    .replace(/<link\s+rel="canonical"[^>]*>/g, '')
}

function splitHoistedMetadata(html) {
  // React 19 emits hoisted metadata at the start of the stream. Because the
  // stream is inserted inside #root, move that prefix into <head> so crawlers
  // and Lighthouse see it in the document head.
  const pattern = /^(?:\s*(?:<title>[\s\S]*?<\/title>|<meta\b[^>]*>|<link\b[^>]*>|<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>))+/i
  const match = html.match(pattern)
  if (!match) return { head: '', body: html }
  return { head: match[0].trim(), body: html.slice(match[0].length) }
}

for (const route of routes) {
  const appHtml = await render(route)
  const { head, body } = splitHoistedMetadata(appHtml)
  const html = template
    .replace('</head>', `${head}</head>`)
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  const outDir = route === '/' ? dist : path.join(dist, route.replace(/^\//, ''))
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), html)
}

console.log(`Prerendered ${routes.length} routes`)
