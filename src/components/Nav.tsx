'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'

import { useScrollDirection } from '@/src/hooks/useScrollDirection'

const navItems = [
  { label: 'About', href: '#about', number: '01.' },
  { label: 'Experience', href: '#experience', number: '02.' },
  { label: 'Projects', href: '#projects', number: '03.' },
  { label: 'Contact', href: '#contact', number: '04.' },
] as const

const easing = [0.22, 1, 0.36, 1] as const

const linkVariants = {
  hidden: { opacity: 0, y: -16 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + index * 0.08,
      duration: 0.45,
      ease: easing,
    },
  }),
}


export function Nav() {
  const scrollDirection = useScrollDirection('down', 8)
  const [scrolledToTop, setScrolledToTop] = useState(true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolledToTop(window.scrollY < 50)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  useEffect(() => {
    if (!isMobileMenuOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isMobileMenuOpen])

  const isHidden = !scrolledToTop && scrollDirection === 'down' && !isMobileMenuOpen
  const headerClasses = [
    'fixed inset-x-0 top-0 z-50 transition-all duration-300',
    scrolledToTop ? 'h-[var(--nav-height)]' : 'h-[var(--nav-scroll-height)]',
    isHidden ? '-translate-y-full' : 'translate-y-0',
    scrolledToTop
      ? 'shadow-none'
      : 'shadow-[0_10px_30px_-10px_rgba(0,0,0,0.7)] backdrop-blur-md',
  ].join(' ')

  const desktopResumeButtonClasses = 'cta-button cta-button--nav'
  const mobileResumeButtonClasses = 'cta-button cta-button--compact'

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: easing }}
        className={headerClasses}
      >
        <nav
          className="site-nav flex h-full w-full items-center justify-between"
        >
          <motion.div
            initial={{ y: -16, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.05, duration: 0.4 }}
            className="flex items-center"
          >
            <Link
              href="/"
              className="inline-flex items-center justify-center transition hover:opacity-80"
              aria-label="Go to home page"
            >
              <Image src="/assets/logo.png" alt="Junior logo" width={42} height={42} priority />
            </Link>
          </motion.div>

          <div className="hidden items-center gap-6 min-[769px]:flex">
            <ol className="flex items-center gap-6">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.href}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  variants={linkVariants}
                  className="list-none"
                >
                  <Link
                    href={`/${item.href}`}
                    className="inline-flex items-center gap-2 py-2.5 text-[13px] text-(--lightest-slate) transition hover:text-(--green)"
                  >
                    <span className="font-mono text-[11px] text-(--green)">
                      {item.number}
                    </span>
                    <span className="tracking-[0.01em]">{item.label}</span>
                  </Link>
                </motion.li>
              ))}
            </ol>

            <motion.div
              custom={navItems.length}
              initial="hidden"
              animate="visible"
              variants={linkVariants}
              className="flex items-center"
            >
              <Link href="/assets/resume.pdf" className={desktopResumeButtonClasses}>
                Resume
              </Link>
            </motion.div>
          </div>

          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded border border-transparent text-(--green) transition hover:border-(--green)/40 hover:text-(--lightest-slate) min-[769px]:hidden"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          >
            {isMobileMenuOpen ? (
              <XMarkIcon className="h-7 w-7" />
            ) : (
              <Bars3Icon className="h-7 w-7" />
            )}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen ? (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: easing }}
            className="fixed inset-0 z-40 flex min-h-screen flex-col bg-(--navy)/95 px-(--section-inline) pb-10 pt-28 backdrop-blur min-[769px]:hidden"
          >
            <ol className="flex flex-1 flex-col items-center justify-center gap-6">
              {navItems.map((item, index) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { delay: 0.08 + index * 0.06, duration: 0.3 },
                  }}
                  exit={{ opacity: 0, y: 12 }}
                  className="list-none"
                >
                  <Link
                    href={`/${item.href}`}
                    className="flex flex-col items-center gap-2 text-center"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="font-mono text-sm text-(--green)">
                      {item.number}
                    </span>
                    <span className="text-3xl font-medium text-(--lightest-slate)">
                      {item.label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ol>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.35 } }}
              exit={{ opacity: 0, y: 12 }}
              className="flex justify-center"
            >
              <Link
                href="/assets/resume.pdf"
                className={mobileResumeButtonClasses}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Resume
              </Link>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
