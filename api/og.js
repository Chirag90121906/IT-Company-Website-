import sharp from 'sharp'

export default async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`)
  const title = (url.searchParams.get('title') || 'Aetheron').slice(0, 120)
  const description = (url.searchParams.get('description') || 'Engineering what’s next').slice(0, 180)

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#080b12"/>
  <text x="72" y="96" fill="#a3ffcb" font-family="sans-serif" font-size="30" letter-spacing="5">AETHERON</text>
  <foreignObject x="72" y="180" width="1056" height="260">
    <div xmlns="http://www.w3.org/1999/xhtml" style="color:#f5f7fa;font-family:sans-serif;font-size:64px;font-weight:800;line-height:1.05;">${escapeXml(title)}</div>
  </foreignObject>
  <foreignObject x="72" y="450" width="1056" height="90">
    <div xmlns="http://www.w3.org/1999/xhtml" style="color:#cfd6e0;font-family:sans-serif;font-size:28px;">${escapeXml(description)}</div>
  </foreignObject>
  <text x="72" y="590" fill="#929aaa" font-family="sans-serif" font-size="24">Independent technology partner</text>
</svg>`

  const png = await sharp(Buffer.from(svg)).png().toBuffer()
  res.setHeader('Content-Type', 'image/png')
  res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400')
  res.status(200).send(png)
}

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}
