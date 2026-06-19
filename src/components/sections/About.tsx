'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const skills = [
  'JavaScript (ES6+)',
  'TypeScript',
  'React / Next.js',
  'Node.js / Express',
  'React Native',
  'MongoDB / PostgreSQL',
]

export function About() {
  return (
    <section
      id="about"
      className="content-section"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.645, 0.045, 0.355, 1] }}
      >
        <h2 className="numbered-heading">About Me</h2>

        <div className="about-inner" style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '50px' }}>
          <div>
            <p>
              I&apos;m a Dhaka-based full-stack and React Native developer with
              more than four years of experience building products across the
              stack. My work spans production-grade web platforms with React and
              Next.js as well as cross-platform mobile apps with React Native
              and Expo.
            </p>

            <p>
              I&apos;m comfortable owning features end-to-end — from API design
              and database architecture to frontend implementation and
              deployment. I regularly work with Node.js, Express.js, Hono,
              MongoDB, PostgreSQL, and modern deployment workflows across
              Vercel, AWS, and Docker.
            </p>

            <p>Here are a few technologies I&apos;ve been working with recently:</p>

            <ul
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(140px, 200px))',
                gap: '0 10px',
                padding: 0,
                margin: '20px 0 0',
                listStyle: 'none',
                overflow: 'hidden',
              }}
            >
              {skills.map((skill) => (
                <li
                  key={skill}
                  style={{
                    position: 'relative',
                    marginBottom: '10px',
                    paddingLeft: '20px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '13px',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      color: 'var(--green)',
                      fontSize: '14px',
                      lineHeight: '12px',
                    }}
                  >
                    ▹
                  </span>
                  {skill}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ position: 'relative', maxWidth: '300px' }}>
            <div
              className="about-pic-wrapper"
              style={{
                display: 'block',
                position: 'relative',
                width: '100%',
                borderRadius: '4px',
                backgroundColor: 'var(--green)',
                boxShadow: '0 10px 30px -15px rgba(0,0,0,0.7)',
                transition: 'var(--transition)',
              }}
            >
              <Image
                src="/assets/me.jpg"
                alt="Saha Junior"
                width={529}
                height={644}
                style={{
                  position: 'relative',
                  borderRadius: '4px',
                  display: 'block',
                  width: '100%',
                  height: 'auto',
                }}
                className="about-img"
              />
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
