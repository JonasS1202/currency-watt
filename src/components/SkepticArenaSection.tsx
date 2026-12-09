import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mountain, Wallet, Brain, ShieldAlert, Coins, ArrowRight } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY } from '../i18n/translations'

const OBJECTION_ICONS: Record<string, typeof Mountain> = {
  alpen: Mountain,
  armut: Wallet,
  sinn: Brain,
  macht: ShieldAlert,
  geld: Coins,
}

export function SkepticArenaSection() {
  const { lang } = useLang()
  const t = COPY.skeptic[lang]
  const [activeId, setActiveId] = useState<string>('alpen')

  const current = t.objections.find((o) => o.id === activeId) ?? t.objections[0]

  return (
    <section
      id="skeptiker"
      className="relative py-24 sm:py-32 px-4 sm:px-6 border-t border-white/6 bg-gradient-to-b from-[#06080D] via-[#0A0E17] to-[#06080D]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-10"
        >
          <div className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#F5A623] mb-3">
            {t.kicker}
          </div>
          <h2 className="text-4xl sm:text-6xl leading-[1.0] text-[#F5F2EB] mb-4">
            {t.h2Pre}
            <span className="italic text-[#FFD074]">{t.h2Em}</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A6B0C3]">{t.lead}</p>
        </motion.div>

        {/* Clean 5-Tab Bar */}
        <div className="flex flex-wrap gap-2 mb-6">
          {t.objections.map((obj, idx) => {
            const TabIcon = OBJECTION_ICONS[obj.id] ?? Mountain
            const active = obj.id === activeId
            return (
              <button
                key={obj.id}
                onClick={() => setActiveId(obj.id)}
                className={`px-4 py-2.5 rounded-full border text-xs sm:text-sm font-medium transition-all flex items-center gap-2 cursor-pointer ${
                  active
                    ? 'bg-[#F5A623] border-[#F5A623] text-[#06080D] font-semibold'
                    : 'bg-white/[0.03] border-white/10 text-[#A6B0C3] hover:border-white/25 hover:text-[#F5F2EB]'
                }`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                <span>
                  <span className="font-mono-tech text-[10px] opacity-65 mr-1">0{idx + 1}</span>
                  {obj.tab}
                </span>
              </button>
            )
          })}
        </div>

        {/* Focused Answer Card */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${lang}-${current.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="glass-panel rounded-3xl p-6 sm:p-10 solar-glow"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <p className="text-sm sm:text-base text-[#FB7185] italic mb-3">{current.myth}</p>
                <h3 className="font-display text-3xl sm:text-5xl text-[#F5F2EB] leading-[1.04] mb-6">
                  {current.headline}
                </h3>

                <ul className="space-y-3.5">
                  {current.bullets.map((b) => (
                    <li key={b.bold} className="text-sm sm:text-base text-[#C7D0E0] leading-relaxed flex gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] mt-2.5 shrink-0" />
                      <span>
                        <strong className="text-[#F5F2EB] font-semibold">{b.bold}</strong> {b.text}
                      </span>
                    </li>
                  ))}
                </ul>

                {current.id === 'geld' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
                    <div className="px-4 py-3 rounded-xl bg-[#FB7185]/10 border border-[#FB7185]/25 text-xs text-[#FECDD3]">
                      {t.deflationLeft}
                    </div>
                    <div className="px-4 py-3 rounded-xl bg-[#34D399]/10 border border-[#34D399]/30 text-xs text-[#D1FAE5]">
                      {t.deflationRight}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-[#F5A623]/14 via-[#F5A623]/5 to-transparent border border-[#F5A623]/30">
                  <div className="text-3xl sm:text-4xl font-mono-tech font-bold text-[#FFD074] mb-2">
                    {current.stat}
                  </div>
                  <p className="text-xs sm:text-sm text-[#D4DCEB] leading-relaxed">{current.statLabel}</p>
                </div>

                <button
                  onClick={() => {
                    const nextIdx = (t.objections.findIndex((o) => o.id === activeId) + 1) % t.objections.length
                    setActiveId(t.objections[nextIdx].id)
                  }}
                  className="w-full py-3 px-4 rounded-xl bg-white/6 hover:bg-white/12 border border-white/10 text-[#F5F2EB] text-xs font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>{t.btnNext}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#FFD074]" />
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
