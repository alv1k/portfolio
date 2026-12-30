import { useEffect } from 'react'
import { translations } from './i18n'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Process from './components/Process'
import Projects from './components/Projects'
import Skills from './components/Skills'
import FAQ from './components/FAQ'
import Brief from './components/Brief'
import Contact from './components/Contact'
import Footer from './components/Footer'
import './App.css'

function detectLang() {
  if (typeof window === 'undefined') return 'ru'
  return window.location.pathname.startsWith('/en') ? 'en' : 'ru'
}

export default function App() {
  const lang = detectLang()
  const t = translations[lang]

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return (
    <div className="app">
      <Navbar t={t} lang={lang} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Services t={t} />
        <Process t={t} />
        <Projects t={t} lang={lang} />
        <Skills t={t} />
        <FAQ t={t} />
        <Brief t={t} lang={lang} />
        <Contact t={t} lang={lang} />
      </main>
      <Footer t={t} lang={lang} />
    </div>
  )
}
