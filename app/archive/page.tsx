import type { Metadata } from 'next'
import type { ReactNode } from 'react'

import { Footer } from '@/src/components/Footer'
import { archiveProjects } from '@/src/data/archiveProjects'

export const metadata: Metadata = {
  title: 'Archive | Saha Junior',
  description: 'A full archive of projects and experiments.',
}

function ExternalIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function AppStoreIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path d="M407 0H105C47.1 0 0 47.1 0 105v302c0 57.9 47.1 105 105 105h302c57.9 0 105-47.1 105-105V105C512 47.1 464.9 0 407 0Zm75 407c0 41.4-33.6 75-75 75H105c-41.4 0-75-33.6-75-75V105c0-41.4 33.6-75 75-75h302c41.4 0 75 33.6 75 75v302Z" />
      <path d="M305.6 123.5c-1.7-6.5-5.9-11.8-11.6-15.2-11.9-6.9-27.3-2.8-34.2 9.2l-3.8 6.7-3.8-6.7c-6.9-11.9-22.2-16-34.2-9.1-11.9 6.9-16 22.2-9.1 34.1l18.3 31.7L159.7 291h-49.2c-13.8 0-25 11.2-25 25s11.2 25 25 25h189.9l-28.9-50h-54.1l85.7-148.5c3.4-5.8 4.3-12.5 2.5-19Z" />
      <path d="M401.5 291h-49.2l-55.9-96.8-28.9 50 86.8 150.3c3.3 5.8 8.7 9.9 15.2 11.7 2.2.6 4.3.9 6.5.9 4.3 0 8.6-1.1 12.5-3.4 11.9-6.9 16-22.2 9.1-34.1L381.2 341h20.3c13.8 0 25-11.2 25-25s-11.2-25-25-25ZM119.3 361l-4.9 8.5c-6.9 11.9-2.8 27.3 9.2 34.2 3.9 2.3 8.2 3.3 12.5 3.3 8.6 0 17.1-4.5 21.7-12.5l19.3-33.5h-57.8Z" />
    </svg>
  )
}

function PlayStoreIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" aria-hidden="true">
      <path d="M464.3 212.1 99.6 8.1C84.2-1.9 64.8-2.7 48.6 6 32.2 14.7 22 31.7 22 50.3v411.4c0 18.6 10.2 35.6 26.6 44.4 16.1 8.6 35.6 7.9 51.1-2.1l364.6-204c16.1-9 25.7-25.4 25.7-43.9 0-18.6-9.6-35-25.7-44Zm-122.6-30.2-50.4 50.4L113.1 54.1l228.6 127.8ZM55.5 467.3V44.7L267.6 256 55.5 467.3Zm57.6-9.4 178.2-178.2 50.4 50.4-228.6 127.8Zm334.8-187.3-75.8 42.4-57-57 57-57 75.8 42.4c7.7 4.3 8.6 11.7 8.6 14.6s-.9 10.3-8.6 14.6Z" />
    </svg>
  )
}

export default function ArchivePage() {
  return (
    <>
      <main className="archive-page">
        <div className="archive-hero">
          <h1 className="big-heading">Archive</h1>
          <p>A big list of things I&rsquo;ve worked on</p>
        </div>

        <div className="archive-table-container">
          <table className="archive-table">
            <colgroup>
              <col className="archive-col-year" />
              <col className="archive-col-title" />
              <col className="archive-col-company" />
              <col className="archive-col-tech" />
              <col className="archive-col-links" />
            </colgroup>
            <thead>
              <tr>
                <th>Year</th>
                <th>Title</th>
                <th className="archive-hide-mobile">Made at</th>
                <th className="archive-hide-mobile">Built with</th>
                <th>Link</th>
              </tr>
            </thead>
            <tbody>
              {archiveProjects.map((project) => {
                const links: Array<{ href: string; label: string; icon: ReactNode }> = []

                if (project.external) {
                  links.push({ href: project.external, label: `${project.title} external link`, icon: <ExternalIcon /> })
                }

                if (project.github) {
                  links.push({ href: project.github, label: `${project.title} GitHub link`, icon: <GitHubIcon /> })
                }

                if (project.ios) {
                  links.push({ href: project.ios, label: `${project.title} App Store link`, icon: <AppStoreIcon /> })
                }

                if (project.android) {
                  links.push({ href: project.android, label: `${project.title} Google Play link`, icon: <PlayStoreIcon /> })
                }

                return (
                  <tr key={`${project.date}-${project.title}`}>
                    <td className="archive-year">{project.date.slice(0, 4)}</td>
                    <td className="archive-title">{project.title}</td>
                    <td className="archive-company archive-hide-mobile">{project.company ?? '—'}</td>
                    <td className="archive-tech archive-hide-mobile">
                      {project.tech.map((item, index) => (
                        <span key={`${item}-${index}`}>
                          {item}
                          {index < project.tech.length - 1 ? <span className="archive-separator"> · </span> : null}
                        </span>
                      ))}
                    </td>
                    <td className="archive-links">
                      <div>
                        {links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            aria-label={link.label}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {link.icon}
                          </a>
                        ))}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </main>
      <Footer />
    </>
  )
}
