import { About } from '@/src/components/sections/About'
import { Footer } from '@/src/components/Footer'
import { Contact } from '@/src/components/sections/Contact'
import { Experience } from '@/src/components/sections/Experience'
import { Intro } from '@/src/components/sections/Intro'
import { Projects } from '@/src/components/sections/Projects'

export default function Home() {
  return (
    <>
      <main
        className="site-main"
      >
        <Intro />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
