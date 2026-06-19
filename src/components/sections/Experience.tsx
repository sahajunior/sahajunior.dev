'use client'

import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const jobs = [
  {
    company: 'Saha Technology Services',
    title: 'Full-Stack & Mobile Developer',
    range: 'May 2024 — Present',
    url: null,
    duties: [
      'Led development of production-grade web applications and cross-platform mobile apps supporting 5,000+ active users.',
      'Built and maintained 30+ RESTful and tRPC APIs with Node.js, Express.js, and Hono handling 20,000+ daily requests.',
      'Integrated AI-powered features and automated deployments with Vercel, Docker, and AWS, reducing release cycles by 40%.',
    ],
  },
  {
    company: 'Alagzoo Corporation',
    title: 'Backend & React Native Developer',
    range: 'Nov 2023 — Apr 2024',
    url: null,
    duties: [
      'Designed and implemented 20+ RESTful APIs serving 10,000+ daily requests using Node.js and Spring Boot.',
      'Architected microservices with JWT and OAuth 2.0 authentication for a multi-tenant SaaS platform supporting 5,000+ concurrent users.',
      'Optimized MySQL and PostgreSQL performance with Redis caching and RabbitMQ workflows, reducing response times and database load.',
    ],
  },
  {
    company: 'Byte Builder Services',
    title: 'Associate Backend Developer',
    range: 'Oct 2022 — Nov 2023',
    url: null,
    duties: [
      'Developed 15+ RESTful APIs with Node.js and Spring Boot supporting 5,000+ concurrent users with 99.9% uptime.',
      'Integrated secure Stripe and PayPal payment flows processing 1,000+ daily transactions reliably.',
      'Improved API performance by 60% and automated delivery using Docker, Kubernetes, and CI/CD pipelines.',
    ],
  },
  {
    company: 'PAP International LTD.',
    title: 'Software Engineer Intern',
    range: 'Jan 2022 — Apr 2022',
    url: null,
    duties: [
      'Built RESTful APIs for NLP services handling 2M+ text processing requests with Node.js.',
      'Developed backend infrastructure for question-answering systems using DPR and RAG architectures.',
      'Built React-based frontend features and reusable UI components while helping reduce model inference latency by 30%.',
    ],
  },
] as const

const sectionVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

const tabHeight = 42

export function Experience() {
  const [activeTab, setActiveTab] = useState(0)
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const [mobileHighlight, setMobileHighlight] = useState({ width: 0, x: 0 })
  const activeJob = jobs[activeTab]

  useEffect(() => {
    const updateMobileHighlight = () => {
      const activeElement = tabRefs.current[activeTab]

      if (!activeElement) {
        return
      }

      setMobileHighlight({
        width: activeElement.offsetWidth,
        x: activeElement.offsetLeft,
      })
    }

    updateMobileHighlight()
    window.addEventListener('resize', updateMobileHighlight)

    return () => window.removeEventListener('resize', updateMobileHighlight)
  }, [activeTab])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const lastIndex = jobs.length - 1
    let nextIndex = activeTab

    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
      nextIndex = activeTab === lastIndex ? 0 : activeTab + 1
    } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
      nextIndex = activeTab === 0 ? lastIndex : activeTab - 1
    } else {
      return
    }

    event.preventDefault()
    setActiveTab(nextIndex)
    requestAnimationFrame(() => tabRefs.current[nextIndex]?.focus())
  }

  return (
    <motion.section
      id="experience"
      className="content-section experience-section"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={sectionVariants}
    >
      <div>
          <h2 className="numbered-heading">Experience</h2>

          <div className="experience-inner flex flex-col min-[768px]:flex-row">
            <div
              role="tablist"
              aria-label="Experience tabs"
              onKeyDown={handleKeyDown}
              className="experience-tablist relative flex gap-4 overflow-x-auto border-b-2 border-(--lightest-navy) min-[768px]:w-max min-[768px]:flex-col min-[768px]:gap-0 min-[768px]:overflow-visible min-[768px]:border-b-0 min-[768px]:border-l-2"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-0.5 bg-(--green) transition-transform duration-250 ease-[cubic-bezier(0.645,0.045,0.355,1)] min-[768px]:hidden"
                style={{
                  width: `${mobileHighlight.width}px`,
                  transform: `translateX(${mobileHighlight.x}px)`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 -left-0.5 hidden h-10.5 w-0.5 bg-(--green) transition-transform duration-250 ease-[cubic-bezier(0.645,0.045,0.355,1)] min-[768px]:block"
                style={{ transform: `translateY(${activeTab * tabHeight}px)` }}
              />
              {jobs.map((job, index) => {
                const isActive = activeTab === index

                return (
                  <button
                    key={job.company}
                    id={`experience-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`experience-panel-${index}`}
                    tabIndex={isActive ? 0 : -1}
                    ref={(element) => {
                      tabRefs.current[index] = element
                    }}
                    onClick={() => setActiveTab(index)}
                    className={[
                      'experience-tab relative z-10 flex h-10.5 min-w-30 shrink-0 items-center justify-center whitespace-nowrap bg-transparent px-5 text-center font-mono text-[13px] leading-6 tracking-[0.05em] transition min-[768px]:w-full min-[768px]:min-w-30 min-[768px]:justify-start min-[768px]:text-left',
                      isActive
                        ? 'experience-tab--active text-(--green)'
                        : 'text-(--light-slate) hover:text-(--lightest-slate)',
                      'hover:bg-(--light-navy)/70 focus-visible:bg-(--light-navy)/70',
                    ].join(' ')}
                  >
                    {job.company}
                  </button>
                )
              })}
            </div>

            <div className="experience-panel-wrap">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeJob.company}
                  id={`experience-panel-${activeTab}`}
                  role="tabpanel"
                  aria-labelledby={`experience-tab-${activeTab}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full max-w-160 px-1.25 py-2.5"
                >
                  <h3 className="mb-1 flex flex-wrap items-baseline gap-x-1 text-[18px] font-medium leading-tight text-(--lightest-slate)">
                    <span>{activeJob.title}</span>
                    {activeJob.url ? (
                      <span className="text-(--green)">
                        @{' '}
                        <a
                          href={activeJob.url}
                          className="text-(--green) transition hover:text-(--lightest-slate)"
                        >
                          {activeJob.company}
                        </a>
                      </span>
                    ) : (
                      <span className="text-(--green)">@ {activeJob.company}</span>
                    )}
                  </h3>

                  <p className="experience-date font-mono text-[13px] text-(--slate)">
                    {activeJob.range}
                  </p>

                  <ul className="experience-duties m-0 list-none p-0 text-[18px]">
                    {activeJob.duties.map((duty) => (
                      <li
                        key={duty}
                        style={{
                          position: 'relative',
                          paddingLeft: '30px',
                          color: 'var(--slate)',
                        }}
                      >
                        <span
                          style={{
                            position: 'absolute',
                            left: 0,
                            color: 'var(--green)',
                            lineHeight: '1.3',
                          }}
                          aria-hidden="true"
                        >&#9657;</span>
                        {duty}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
      </div>
    </motion.section>
  )
}
