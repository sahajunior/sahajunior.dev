import { ImageResponse } from 'next/og'

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          background: '#1a1714',
          color: '#f0e6d0',
          padding: '64px 72px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 28,
            border: '2px solid rgba(240, 168, 71, 0.35)',
            borderRadius: 28,
          }}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            width: '100%',
            height: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 28,
              letterSpacing: 6,
              color: '#f0a847',
            }}
          >
            SJS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 860 }}>
            <div
              style={{
                display: 'flex',
                fontSize: 24,
                color: '#f0a847',
                marginBottom: 20,
              }}
            >
              Full-Stack &amp; Mobile Developer
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                fontSize: 76,
                lineHeight: 1,
                fontWeight: 700,
                letterSpacing: -3,
              }}
            >
              <span>Saha Junior</span>
              <span style={{ color: '#8c7e68' }}>Builds for web and mobile.</span>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 24,
              color: '#d4c4a8',
            }}
          >
            React, Next.js, Node.js, React Native
          </div>
        </div>
      </div>
    ),
    size,
  )
}
