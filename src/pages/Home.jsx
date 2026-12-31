import { useEffect } from 'react'
import MainLayout from '../templates/MainLayout'
import Hero from '../organisms/Hero'
import Services from '../organisms/Services'
import Process from '../organisms/Process'
import About from '../organisms/About'
import Projects from '../organisms/Projects'
import Skills from '../organisms/Skills'
import Contact from '../organisms/Contact'

export default function Home() {
  // Al llegar desde otra pagina (ej. /blog -> /#contacto) la seccion aun no existia
  // cuando el navegador intento scrollear, asi que lo hacemos al montar.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [])

  return (
    <MainLayout>
      <Hero />
      <Services />
      <Process />
      <About />
      {/* <Projects /> */}
      <Skills />
      <Contact />
    </MainLayout>
  )
}
