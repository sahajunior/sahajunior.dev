'use client'

import { socialLinks } from '@/src/data/social'

export function Footer() {
  return (
    <footer
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: 'auto',
        minHeight: '70px',
        padding: '40px 15px 20px',
        textAlign: 'center',
      }}
    >
      {/* Social links — mobile only (sidebars hidden on mobile) */}
      <div className="footer-social">
        <ul
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 0,
            margin: 0,
            listStyle: 'none',
            width: '100%',
            maxWidth: '270px',
          }}
        >
          {socialLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                aria-label={link.label}
                target="_blank"
                rel="noreferrer"
                className="text-(--light-slate) transition hover:text-(--green) focus-visible:text-(--green)"
                style={{
                  display: 'flex',
                  padding: '10px',
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  style={{ width: '20px', height: '20px', fill: 'currentColor' }}
                >
                  <path d={link.path} />
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div
        style={{
          color: 'var(--light-slate)',
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
          lineHeight: 1,
        }}
      >
        <p style={{ margin: 0, padding: '10px' }}>
          Built by Saha Junior
        </p>
      </div>
    </footer>
  )
}
