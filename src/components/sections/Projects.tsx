'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { motion } from 'framer-motion'

type FeaturedProject = {
  title: string
  description: string
  tech: readonly string[]
  github: string | null
  external: string | null
  image: string | null
}

type OtherProject = {
  title: string
  description: string
  tech: readonly string[]
  github: string | null
  external: string | null
}

const featuredProjects: readonly FeaturedProject[] = [
  {
    title: 'TinyTreasures',
    description:
      'A full-stack marketplace with product discovery, secure authentication, media uploads, payments, order workflows, and an administration dashboard.',
    tech: ['React', 'TypeScript', 'Express', 'MongoDB', 'Stripe'],
    github: 'https://github.com/sahajunior/TinyTreasures',
    external: 'https://tiny-treasures-two.vercel.app',
    image: '/assets/projects/tiny_treasures.png',
  },
  {
    title: 'Doclytics',
    description:
      'A document Q&A system that ingests PDFs, retrieves relevant passages with pgvector, and streams grounded answers with inline citations.',
    tech: ['Next.js', 'Supabase', 'pgvector', 'OpenRouter', 'Vercel AI SDK'],
    github: 'https://github.com/sahajunior/doclytics',
    external: 'https://doclytics.netlify.app/',
    image: '/assets/projects/doclytics.png',
  },
  {
    title: 'IntelliStack',
    description:
      'A multi-tenant SaaS analytics platform with organization-scoped metrics, real-time activity, team management, and an AI assistant.',
    tech: ['Next.js', 'TypeScript', 'tRPC', 'PostgreSQL', 'Pusher'],
    github: 'https://github.com/sahajunior/IntelliStack',
    external: 'https://intelli-stack.vercel.app',
    image: '/assets/projects/intellistack.png',
  }
]

const otherProjects: readonly OtherProject[] = [
  {
    title: 'HealthWarehouse',
    description:
      'A React Native health and pharmacy app covering product orders, health records, pill reminders, notifications, and location-aware services.',
    tech: ['React Native', 'TypeScript', 'Redux Toolkit', 'Firebase'],
    github: 'https://github.com/sahajunior/HealthWarehouse',
    external: null,
  },
  {
    title: 'Uplift Student',
    description:
      'A cross-platform student support app with appointments, messaging, workshops, resources, notifications, and live video sessions.',
    tech: ['React Native', 'TypeScript', 'SignalR', 'VideoSDK'],
    github: 'https://github.com/sahajunior/UpliftStudent',
    external: null,
  },
  {
    title: 'iPhone 15 Pro Experience',
    description:
      'An interactive product experience built with timeline animation and realtime 3D rendering.',
    tech: ['React', 'Three.js', 'React Three Fiber', 'GSAP'],
    github: 'https://github.com/sahajunior/iPhone15Pro',
    external: null,
  },
  {
    title: 'TypeScript Task Board',
    description:
      'A typed task manager with drag-and-drop organization, animated updates, and dark-mode support.',
    tech: ['React', 'TypeScript', 'Material UI', 'React Beautiful DnD'],
    github: 'https://github.com/sahajunior/ToDo_TS',
    external: null,
  },
  {
    title: 'CSS Masterpieces Vault',
    description:
      'A collection of interface experiments focused on expressive layouts, animation, and modern CSS techniques.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/sahajunior/CSSMasterpiecesVault',
    external: null,
  },
  {
    title: 'Ahsan Manzil Museum',
    description:
      'A desktop museum management application created as an object-oriented programming project.',
    tech: ['C++', 'OOP', 'Desktop Application'],
    github: 'https://github.com/sahajunior/Ahsan-Manzil-Museum',
    external: null,
  },
]

const GRID_LIMIT = 6

function FolderIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: '40px', color: 'var(--green)' }}
      aria-hidden="true"
    >
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function GitHubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

function ExternalIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ width: `${size}px`, height: `${size}px` }}
      aria-hidden="true"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export function Projects() {
  const [showMore, setShowMore] = useState(false)
  const visibleProjects = showMore ? otherProjects : otherProjects.slice(0, GRID_LIMIT)

  return (
    <section
      id="projects"
      className="content-section projects-section"
    >
      <h2 className="numbered-heading">Some Things I&apos;ve Built</h2>

      {/* Featured projects — 12-column alternating grid */}
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {featuredProjects.map((project, index) => {
          const isOdd = index % 2 === 0

          return (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.645, 0.045, 0.355, 1] }}
              className={`featured-project ${isOdd ? 'featured-project--odd' : 'featured-project--even'}`}
              style={{
                position: 'relative',
                display: 'grid',
                gap: '10px',
                gridTemplateColumns: 'repeat(12, 1fr)',
                alignItems: 'center',
                marginBottom: index < featuredProjects.length - 1 ? '100px' : 0,
              }}
            >
              {/* Text content */}
              <div
                className="project-content"
                style={{
                  position: 'relative',
                  gridColumn: isOdd ? '7 / -1' : '1 / 8',
                  gridRow: '1 / -1',
                  zIndex: 2,
                  textAlign: isOdd ? 'right' : 'left',
                }}
              >
                <p
                  style={{
                    margin: '10px 0',
                    color: 'var(--green)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                    fontWeight: 400,
                  }}
                >
                  Featured Project
                </p>
                <h3
                  style={{
                    color: 'var(--lightest-slate)',
                    fontSize: 'clamp(24px, 5vw, 28px)',
                    marginBottom: '20px',
                  }}
                >
                  {project.external ? (
                    <a
                      href={project.external}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: 'inherit', textDecoration: 'none', transition: 'var(--transition)' }}
                    >
                      {project.title}
                    </a>
                  ) : (
                    project.title
                  )}
                </h3>
                <div
                  className="project-description"
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    padding: '25px',
                    borderRadius: '4px',
                    backgroundColor: 'var(--light-navy)',
                    color: 'var(--light-slate)',
                    fontSize: '18px',
                    boxShadow: '0 10px 30px -15px rgba(0,0,0,0.7)',
                    transition: 'var(--transition)',
                  }}
                >
                  <p style={{ margin: 0 }}>{project.description}</p>
                </div>
                <ul
                  className="project-tech-list"
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: isOdd ? 'flex-end' : 'flex-start',
                    position: 'relative',
                    zIndex: 2,
                    margin: '25px 0 10px',
                    padding: 0,
                    listStyle: 'none',
                    gap: '0',
                  }}
                >
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      style={{
                        margin: isOdd ? `0 0 5px 20px` : `0 20px 5px 0`,
                        color: 'var(--light-slate)',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '13px',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {t}
                    </li>
                  ))}
                </ul>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: isOdd ? 'flex-end' : 'flex-start',
                    marginTop: '10px',
                    marginLeft: isOdd ? 0 : '-10px',
                    marginRight: isOdd ? '-10px' : 0,
                    color: 'var(--lightest-slate)',
                  }}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub link"
                      className="project-icon-link"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '10px',
                        color: 'inherit',
                      }}
                    >
                      <GitHubIcon size={20} />
                    </a>
                  )}
                  {project.external && (
                    <a
                      href={project.external}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="External link"
                      className="project-icon-link"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '10px',
                        color: 'inherit',
                      }}
                    >
                      <ExternalIcon size={22} />
                    </a>
                  )}
                </div>
              </div>

              {/* Image */}
              <div
                style={{
                  gridColumn: isOdd ? '1 / 8' : '6 / -1',
                  gridRow: '1 / -1',
                  position: 'relative',
                  zIndex: 1,
                  borderRadius: '4px',
                  boxShadow: '0 10px 30px -15px rgba(0,0,0,0.7)',
                }}
                className="project-image-wrap"
              >
                <a
                  href={project.external ?? project.github ?? '#'}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    backgroundColor: 'var(--green)',
                    borderRadius: '4px',
                    position: 'relative',
                    verticalAlign: 'middle',
                  }}
                  className="project-image-link"
                >
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={700}
                      height={438}
                      style={{
                        borderRadius: '4px',
                        mixBlendMode: 'multiply',
                        filter: 'grayscale(100%) contrast(1) brightness(90%)',
                        display: 'block',
                        width: '100%',
                        height: 'auto',
                        transition: 'var(--transition)',
                      }}
                      className="project-img"
                    />
                  )}
                </a>
              </div>
            </motion.li>
          )
        })}
      </ul>

      {/* Other noteworthy projects */}
      <div style={{ marginTop: '100px' }}>
        <h3
          style={{
            fontSize: 'clamp(24px, 5vw, 32px)',
            margin: '0 0 10px',
            textAlign: 'center',
          }}
        >
          Other Noteworthy Projects
        </h3>
        <Link
          href="/archive"
          style={{
            display: 'block',
            textAlign: 'center',
            color: 'var(--green)',
            fontFamily: 'var(--font-mono)',
            fontSize: '13px',
            marginBottom: '50px',
          }}
        >
          view the archive
        </Link>

        <ul
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(300px, 100%), 1fr))',
            gap: '15px',
            listStyle: 'none',
            padding: 0,
            margin: 0,
          }}
        >
          {visibleProjects.map((project, index) => (
            <motion.li
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.3,
                delay: index >= GRID_LIMIT ? (index - GRID_LIMIT) * 0.1 : 0,
                ease: [0.645, 0.045, 0.355, 1],
              }}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'default',
                height: '100%',
                borderRadius: '4px',
                backgroundColor: 'var(--light-navy)',
                padding: '2rem 1.75rem',
                boxShadow: '0 10px 30px -15px rgba(0,0,0,0.7)',
                transition: 'var(--transition)',
              }}
              className="other-project-card"
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '50px',
                }}
              >
                <FolderIcon />
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    color: 'var(--light-slate)',
                  }}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="project-icon-link"
                      style={{
                        display: 'flex',
                        padding: '5px 7px',
                        color: 'inherit',
                      }}
                    >
                      <GitHubIcon />
                    </a>
                  )}
                  {project.external && (
                    <a
                      href={project.external}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} external`}
                      className="project-icon-link"
                      style={{
                        display: 'flex',
                        padding: '5px 7px',
                        color: 'inherit',
                      }}
                    >
                      <ExternalIcon size={20} />
                    </a>
                  )}
                </div>
              </div>

              <h4
                style={{
                  color: 'var(--lightest-slate)',
                  fontSize: '22px',
                  fontWeight: 500,
                  margin: '0 0 10px',
                  lineHeight: 1.15,
                  transition: 'var(--transition)',
                }}
                className="other-project-title"
              >
                {project.title}
              </h4>

              <p
                style={{
                  color: 'var(--slate)',
                  fontSize: '17px',
                  lineHeight: 1.6,
                  flex: 1,
                  margin: 0,
                }}
              >
                {project.description}
              </p>

              <ul
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0 15px',
                  marginTop: 'auto',
                  listStyle: 'none',
                  padding: '20px 0 0',
                  color: 'var(--light-slate)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                }}
              >
                {project.tech.map((item) => (
                  <li key={item} style={{ margin: '0 0 5px 0' }}>{item}</li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>

        {otherProjects.length > GRID_LIMIT && (
          <div style={{ textAlign: 'center', marginTop: '80px' }}>
            <button
              onClick={() => setShowMore((s) => !s)}
              className="cta-button"
            >
              Show {showMore ? 'Less' : 'More'}
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
