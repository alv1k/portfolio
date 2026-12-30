import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

export default function Navbar({ t, lang }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)

      const sections = ['hero', 'about', 'services', 'process', 'projects', 'skills', 'faq', 'contact']
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navItems = [
    { id: 'about', label: t.nav.about },
    { id: 'services', label: t.nav.services },
    { id: 'projects', label: t.nav.projects },
    { id: 'skills', label: t.nav.skills },
    { id: 'contact', label: t.nav.contact },
  ]

  const langHref = lang === 'ru' ? '/en/' : '/'

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.container}>
        <a
          href="#hero"
          className={styles.logo}
          onClick={() => setMobileOpen(false)}
          aria-label="alena.dev"
        >
          <span className={styles.logo_icon}>/</span>
          <span className={styles.logo_text}>alena.dev</span>
        </a>

        <div className={`${styles.links} ${mobileOpen ? styles.open : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`${styles.link} ${activeSection === item.id ? styles.active : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={langHref}
            className={styles.lang_btn}
            hrefLang={lang === 'ru' ? 'en' : 'ru'}
            lang={lang === 'ru' ? 'en' : 'ru'}
            onClick={() => setMobileOpen(false)}
          >
            {lang === 'ru' ? '🇷🇺 RU' : '🇬🇧 EN'}
          </a>
        </div>

        <button
          className={styles.burger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
          aria-expanded={mobileOpen}
        >
          <span className={`${styles.burger_line} ${mobileOpen ? styles.open : ''}`} />
          <span className={`${styles.burger_line} ${mobileOpen ? styles.open : ''}`} />
          <span className={`${styles.burger_line} ${mobileOpen ? styles.open : ''}`} />
        </button>
      </div>
    </nav>
  )
}
