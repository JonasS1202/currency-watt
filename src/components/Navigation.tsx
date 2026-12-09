import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Sun, Menu, X, Globe } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY } from '../i18n/translations'

export function Navigation() {
  const { lang, setLang } = useLang()
  const t = COPY.nav[lang]

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 })
  const [activeId, setActiveId] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      if (window.scrollY < 160) {
        setActiveId('hero')
        return
      }
      const scrollPos = window.scrollY + window.innerHeight * 0.35
      for (let i = t.chapters.length - 1; i >= 0; i--) {
        const el = document.getElementById(t.chapters[i].id)
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(t.chapters[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [t.chapters])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#06080D]/82 backdrop-blur-xl border-b border-white/8'
          : 'bg-gradient-to-b from-[#06080D]/82 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
        <a href="#hero" className="flex items-center gap-2.5 group shrink-0">
          <span className="w-8 h-8 rounded-full bg-[#F5A623]/15 border border-[#F5A623]/40 flex items-center justify-center group-hover:bg-[#F5A623]/25 transition-colors">
            <Sun className="w-4 h-4 text-[#FFD074]" />
          </span>
          <span className="font-mono-tech text-xs sm:text-sm tracking-[0.2em] uppercase text-[#F5F2EB] font-medium">
            {t.brandLeft}
            <span className="text-[#F5A623]">:</span> {t.brandRight}
          </span>
        </a>

        <nav className="hidden xl:flex items-center gap-1">
          {t.chapters.slice(1).map((c) => {
            const active = activeId === c.id
            return (
              <a
                key={c.id}
                href={`#${c.id}`}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                  active
                    ? 'bg-[#F5A623]/18 text-[#FFD074] border border-[#F5A623]/35'
                    : 'text-[#A6B0C3] hover:text-[#F5F2EB] border border-transparent'
                }`}
              >
                <span className="font-mono-tech text-[10px] opacity-65">{c.num}</span>
                <span>{c.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Sleek EN / DE Language Switcher */}
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center p-0.5 rounded-full bg-white/[0.06] border border-white/12"
          >
            <Globe className="w-3.5 h-3.5 text-[#8B97AD] ml-2 mr-1 hidden sm:block" />
            <button
              onClick={() => setLang('en')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-semibold tracking-wider transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#F5A623] text-[#06080D] shadow-[0_0_12px_rgba(245,166,35,0.45)]'
                  : 'text-[#A6B0C3] hover:text-[#F5F2EB]'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('de')}
              className={`px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-semibold tracking-wider transition-all cursor-pointer ${
                lang === 'de'
                  ? 'bg-[#F5A623] text-[#06080D] shadow-[0_0_12px_rgba(245,166,35,0.45)]'
                  : 'text-[#A6B0C3] hover:text-[#F5F2EB]'
              }`}
            >
              DE
            </button>
          </div>

          <a
            href="#skeptiker"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/6 hover:bg-[#F5A623]/20 border border-white/12 hover:border-[#F5A623]/40 text-[#F5F2EB] transition-all"
          >
            {t.skepticCta}
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="xl:hidden p-2 rounded-lg text-[#A6B0C3] hover:text-white cursor-pointer"
            aria-label={t.menuAria}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden bg-[#0D111A]/95 backdrop-blur-xl border-b border-white/10 px-4 py-4 space-y-1">
          {t.chapters.map((c) => (
            <a
              key={c.id}
              href={`#${c.id}`}
              onClick={() => setMobileOpen(false)}
              className={`block px-3 py-2 rounded-lg text-sm ${
                activeId === c.id ? 'bg-[#F5A623]/15 text-[#FFD074]' : 'text-[#A6B0C3]'
              }`}
            >
              <span className="font-mono-tech text-xs mr-2 opacity-60">{c.num}</span>
              {c.label}
            </a>
          ))}
        </div>
      )}

      {/* Solar reading progress bar */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-[#F5A623] via-[#FFD074] to-[#38BDF8]"
      />
    </header>
  )
}
