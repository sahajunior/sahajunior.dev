import { ImageResponse } from 'next/og'

export const size = {
  width: 1200,
  height: 600,
}

export const contentType = 'image/png'

export default function TwitterImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          width: '100%',
          height: '100%',
          background: '#1a1714',
          color: '#f0e6d0',
          padding: '56px 64px',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 24,
            border: '2px solid rgba(240, 168, 71, 0.35)',
            borderRadius: 24,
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
              fontSize: 24,
              letterSpacing: 6,
              color: '#f0a847',
            }}
          >
            SJS
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 760 }}>
            <div
              style={{
                display: 'flex',
                fontSize: 20,
                color: '#f0a847',
                marginBottom: 18,
              }}
            >
              Saha Junior
            </div>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                fontSize: 60,
                lineHeight: 1,
                fontWeight: 700,
                letterSpacing: -2,
              }}
            >
              <span>Full-Stack &amp; Mobile Developer</span>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: 22,
              color: '#d4c4a8',
            }}
          >
            MERN stack, React Native, AI-powered product work
          </div>
        </div>
      </div>
    ),
    size,
  )
}
