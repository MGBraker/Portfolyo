import { useState, useEffect } from 'react'
import { CONTENT } from './data/portfolioData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Journey from './components/Journey'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-lang')
      return saved === 'en' ? 'en' : 'tr'
    } catch {
      return 'tr'
    }
  })

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('portfolio-theme')
      if (saved === 'light' || saved === 'dark') return saved
    } catch {
      // ignore storage errors
    }
    return 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'tr'
        ? 'Eray Turhan | Bilgisayar Mühendisliği & Oyun Geliştirme'
        : 'Eray Turhan | Computer Engineering & Game Development'
    try {
      localStorage.setItem('portfolio-lang', lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  const t = CONTENT[lang]

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-slate-50 text-slate-900 dark:bg-[#07090f] dark:text-slate-100 transition-colors duration-300">
      <Navbar
        lang={lang}
        setLang={setLang}
        theme={theme}
        toggleTheme={toggleTheme}
        t={t}
      />
      <main>
        <Hero t={t} lang={lang} />
        <About t={t} />
        <Skills t={t} />
        <Projects t={t} />
        <Journey t={t} />
        <Contact t={t} lang={lang} />
      </main>
      <Footer t={t} />
    </div>
  )
}
