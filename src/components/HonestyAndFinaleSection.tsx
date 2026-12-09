import { useState } from 'react'
import { motion } from 'framer-motion'
import { Scale, LockOpen, Compass, Check, Sparkles, ArrowUp } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY } from '../i18n/translations'

const GUARDRAIL_ICONS = [Scale, LockOpen, Compass]

export function HonestyAndFinaleSection() {
  const { lang } = useLang()
  const t = COPY.finale[lang]

  const [clicked, setClicked] = useState<string[]>([])

  const toggle = (id: string) => {
    setClicked((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <>
      <section id="ehrlichkeit" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl mb-14"
          >
            <div className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#38BDF8] mb-3">
              {t.kicker}
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#F5F2EB] mb-5">
              {t.h2Pre}
              <span className="italic text-[#38BDF8]">{t.h2Em}</span>
            </h2>
            <p className="text-base sm:text-lg text-[#A6B0C3] leading-relaxed">{t.intro}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {t.guardrails.map((g, idx) => {
              const Icon = GUARDRAIL_ICONS[idx] ?? Compass
              return (
                <div
                  key={g.title}
                  className="glass-panel rounded-3xl p-6 sm:p-7 flex flex-col justify-between border border-white/10 hover:border-[#38BDF8]/35 transition-colors"
                >
                  <div>
                    <div className="w-11 h-11 rounded-2xl bg-[#38BDF8]/12 border border-[#38BDF8]/30 flex items-center justify-center mb-5">
                      <Icon className="w-5 h-5 text-[#38BDF8]" />
                    </div>
                    <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#38BDF8] mb-2">
                      {g.tag}
                    </div>
                    <h3 className="font-sans text-lg font-semibold text-[#F5F2EB] mb-3">{g.title}</h3>
                    <p className="text-sm text-[#A6B0C3] leading-relaxed">{g.body}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="glass-panel rounded-2xl p-6 border border-[#F5A623]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm sm:text-base text-[#F5F2EB] leading-relaxed max-w-3xl">
              <strong className="text-[#FFD074]">{t.calloutStrong}</strong> {t.calloutBodyPre}{' '}
              <em>{t.calloutEm}</em>
              {t.calloutBodyPost}
            </p>
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FFD074] shrink-0">
              First Principles ✓
            </span>
          </div>
        </div>
      </section>

      <section className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/6 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="./images/cosmos-horizon.jpg"
            alt={t.imgAlt}
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06080D] via-[#06080D]/72 to-[#06080D]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/14 border border-[#F5A623]/35 text-[#FFD074] text-xs font-mono-tech uppercase tracking-widest mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.badgeFinale}</span>
            </div>
            <h2 className="text-4xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#F5F2EB] mb-6">
              {t.finaleH2Line1} <br />
              <span className="text-gradient-solar italic">{t.finaleH2Line2}</span>
            </h2>
            <p className="text-base sm:text-lg text-[#D4DCEB] max-w-2xl mx-auto leading-relaxed">
              {t.finaleSub}
            </p>
          </motion.div>

          <div className="glass-panel rounded-3xl p-6 sm:p-8 solar-glow mb-10">
            <div className="space-y-3">
              {t.breakthroughs.map((b) => {
                const active = clicked.includes(b.id)
                return (
                  <button
                    key={b.id}
                    onClick={() => toggle(b.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-4 cursor-pointer ${
                      active
                        ? 'bg-[#F5A623]/15 border-[#F5A623]/55 text-[#F5F2EB]'
                        : 'bg-[#06080D]/60 border-white/10 text-[#C7D0E0] hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                        active
                          ? 'bg-[#F5A623] border-[#F5A623] text-[#06080D]'
                          : 'border-white/25 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </span>
                    <span className="text-sm sm:text-base">{b.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-[#FFD074]">
                  {t.statusPrefix} {clicked.length} / {t.breakthroughs.length} {t.statusSuffix}
                </div>
                <p className="text-sm text-[#C7D0E0] mt-1">
                  {clicked.length === 0 ? t.msgZero : clicked.length < 4 ? t.msgMid : t.msgHigh}
                </p>
              </div>
              <a
                href="#hero"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/8 hover:bg-[#F5A623]/20 border border-white/15 hover:border-[#F5A623]/50 text-xs font-mono-tech uppercase tracking-wider text-[#F5F2EB] transition-all shrink-0"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                {t.backTop}
              </a>
            </div>
          </div>

          <footer className="text-center text-xs text-[#8B97AD] space-y-2 pt-4">
            <p className="font-mono-tech uppercase tracking-[0.2em] text-[#A6B0C3]">{t.footerBrand}</p>
            <p>{t.footerCredits}</p>
          </footer>
        </div>
      </section>
    </>
  )
}
