'use client'

import { motion } from 'framer-motion'

export function Contact() {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.645, 0.045, 0.355, 1] }}
      className="content-section contact-section"
      style={{
        textAlign: 'center',
      }}
    >
      <h2 className="numbered-heading overline">What&apos;s Next?</h2>

      <h3
        className="title"
        style={{ fontSize: 'clamp(40px, 5vw, 60px)', margin: 0 }}
      >
        Get In Touch
      </h3>

      <p style={{ margin: '20px 0 0' }}>
        I&apos;m open to full-stack, backend, and React Native opportunities.
        Whether you have a question or just want to say hi, feel free to reach
        out; I&apos;ll do my best to get back to you!
      </p>

      <a
        className="cta-button"
        href="mailto:sahajunior@outlook.com"
        style={{ marginTop: '50px' }}
      >
        Say Hello
      </a>
    </motion.section>
  )
}
