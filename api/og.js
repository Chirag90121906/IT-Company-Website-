import { ImageResponse } from '@vercel/og'

export const config = { runtime: 'edge' }

export default async function handler(req) {
  const { searchParams } = new URL(req.url)
  const title = (searchParams.get('title') || 'Aetheron').slice(0, 120)
  const description = (searchParams.get('description') || 'Engineering what’s next').slice(0, 180)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#080b12',
          color: '#f5f7fa',
          padding: '72px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 30, color: '#a3ffcb', letterSpacing: '0.18em' }}>AETHERON</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 }}>{title}</div>
          <div style={{ fontSize: 28, color: '#cfd6e0', maxWidth: 980 }}>{description}</div>
        </div>
        <div style={{ fontSize: 24, color: '#929aaa' }}>Independent technology partner</div>
      </div>
    ),
    { width: 1200, height: 630 },
  )
}
