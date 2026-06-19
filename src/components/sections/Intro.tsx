'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.75,
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export function Intro() {
  return (
    <section
      id="intro"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0',
      }}
    >
      <motion.div
        className="flex w-full flex-col items-start"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          style={{ margin: '0 0 30px 4px', color: 'var(--green)', fontFamily: 'var(--font-mono)', fontSize: 'clamp(14px, 5vw, 16px)', fontWeight: 400 }}
        >
          Hi, my name is
        </motion.h1>

        <motion.h2
          variants={itemVariants}
          className="big-heading"
        >
          Saha Junior.
        </motion.h2>

        <motion.h3
          variants={itemVariants}
          className="big-heading"
          style={{ marginTop: '5px', color: 'var(--slate)', lineHeight: 0.9 }}
        >
          I build things for the web.
        </motion.h3>

        <motion.p
          variants={itemVariants}
          style={{ margin: '20px 0 0', maxWidth: '540px' }}
        >
          I&apos;m a MERN stack and React Native developer with 4+ years of
          experience building production-grade web and cross-platform mobile
          applications. Currently focused on full-stack, backend, and React
          Native roles where I can ship reliable, user-focused products.
        </motion.p>

        <motion.div variants={itemVariants} style={{ marginTop: '50px' }}>
          <Link href="/#projects" className="cta-button">
            Check out my work!
          </Link>
        </motion.div>
      </motion.div>
    </section>
  )
}
