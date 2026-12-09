import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp, Share2, Check } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY } from '../i18n/translations'

export function HonestyAndFinaleSection() {
  const { lang } = useLang()
  const t = COPY.finale[lang]
  const [copiedKey, setCopiedKey] = useState<'en' | 'de' | null>(null)

  const copyShareUrl = async (target: 'en' | 'de') => {
    const base = `${window.location.origin}${window.location.pathname}`
    const url = target === 'de' ? `${base}?lang=de` : base
    try {
      await navigator.clipboard.writeText(url)
      setCopiedKey(target)
      setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      // Fallback ignored silently
    }
  }

  return (
    <section id="ehrlichkeit" className="relative pt-20 pb-24 sm:pt-24 sm:pb-32 px-4 sm:px-6 border-t border-white/6 overflow-hidden">
      {/* Compact Intellectual Honesty Strip */}
      <div className="relative z-10 max-w-6xl mx-auto mb-24">
        <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#38BDF8] mb-5">
          {t.honestyKicker}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {t.guardrails.map((g) => (
            <div key={g.num} className="p-5 rounded-2xl bg-[#0D111A]/85 border border-white/10">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="font-mono-tech text-xs text-[#38BDF8]">{g.num}</span>
                <h3 className="font-sans text-sm font-semibold text-[#F5F2EB]">{g.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-[#A6B0C3] leading-relaxed">{g.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cinematic Finale Backdrop */}
      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden border border-white/12 min-h-[420px] sm:min-h-[480px] flex flex-col justify-end p-8 sm:p-14">
          <img
            src="./images/cosmos-horizon.jpg"
            alt={t.imgAlt}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06080D]/95 via-[#06080D]/50 to-[#06080D]/20" />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 max-w-2xl"
          >
            <h2 className="text-4xl sm:text-6xl lg:text-7xl leading-[0.96] text-[#F5F2EB] mb-5">
              {t.h2Line1}
              <br />
              <span className="text-gradient-solar italic">{t.h2Line2}</span>
            </h2>
            <p className="text-base sm:text-lg text-[#D4DCEB] leading-relaxed mb-8">{t.sub}</p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => copyShareUrl('en')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F5A623] hover:bg-[#FFD074] text-[#06080D] text-xs sm:text-sm font-semibold transition-all cursor-pointer"
              >
                {copiedKey === 'en' ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{copiedKey === 'en' ? t.copied : t.copyEn}</span>
              </button>
              <button
                onClick={() => copyShareUrl('de')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/15 text-[#F5F2EB] text-xs sm:text-sm font-medium transition-all cursor-pointer"
              >
                {copiedKey === 'de' ? <Check className="w-4 h-4 text-[#34D399]" /> : <Share2 className="w-4 h-4" />}
                <span>{copiedKey === 'de' ? t.copied : t.copyDe}</span>
              </button>
              <a
                href="#hero"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-white/6 hover:bg-white/12 text-[#C7D0E0] text-xs font-mono-tech uppercase tracking-wider transition-colors"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                {t.backTop}
              </a>
            </div>
          </motion.div>
        </div>

        <footer className="text-center text-xs text-[#7D89A0] mt-10">
          {t.footer}
        </footer>
      </div>
    </section>
  )
}
