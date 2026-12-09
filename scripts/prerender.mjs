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

for (const route of routes) {
  const appHtml = await render(route)
  const html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
  const outDir = route === '/' ? dist : path.join(dist, route.replace(/^\//, ''))
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), html)
}

console.log(`Prerendered ${routes.length} routes`)
