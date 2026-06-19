import { socialLinks } from '@/src/data/social'

export function SocialSidebar() {
  return (
    <aside
      className="side-rail side-rail--left pointer-events-none z-40"
    >
      <div className="side-rail__content side-rail__content--social pointer-events-auto flex flex-col items-center">
        {socialLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            aria-label={link.label}
            target="_blank"
            rel="noreferrer"
            className="side-rail__social-link text-(--slate) transition hover:-translate-y-1 hover:text-(--green)"
          >
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5 fill-current"
            >
              <path d={link.path} />
            </svg>
          </a>
        ))}
        <div className="side-rail__line" />
      </div>
    </aside>
  )
}
