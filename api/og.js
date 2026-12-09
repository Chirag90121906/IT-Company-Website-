import React from 'react'
export const config = { runtime: 'edge' }
import { ImageResponse } from '@vercel/og'

export default async function handler(req) {
  const { searchParams } = new URL(req.url)
  const title = (searchParams.get('title') || 'Aetheron').slice(0, 120)
  const description = (searchParams.get('description') || 'Engineering what’s next').slice(0, 180)

  return new ImageResponse(
    React.createElement(
      'div',
      {
        style: {
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#080b12',
          color: '#f5f7fa',
          padding: '72px',
          fontFamily: 'sans-serif',
        },
      },
      React.createElement('div', { style: { fontSize: 30, color: '#a3ffcb', letterSpacing: '0.18em' } }, 'AETHERON'),
      React.createElement(
        'div',
        { style: { display: 'flex', flexDirection: 'column', gap: 24 } },
        React.createElement('div', { style: { fontSize: 64, fontWeight: 800, lineHeight: 1.05, maxWidth: 980 } }, title),
        React.createElement('div', { style: { fontSize: 28, color: '#cfd6e0', maxWidth: 980 } }, description),
      ),
      React.createElement('div', { style: { fontSize: 24, color: '#929aaa' } }, 'Independent technology partner'),
    ),
    { width: 1200, height: 630 },
  )
}
