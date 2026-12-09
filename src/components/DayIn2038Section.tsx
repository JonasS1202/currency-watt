import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sunrise, Sun, Compass, Utensils } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY } from '../i18n/translations'

const ICONS = [Sunrise, Sun, Compass, Utensils]

export function DayIn2038Section() {
  const { lang } = useLang()
  const t = COPY.day2038[lang]

  const [index, setIndex] = useState(3)
  const current = t.moments[index]

  return (
    <section id="jahr2038" className="relative py-24 sm:py-32 px-4 sm:px-6 border-t border-white/6">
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
          <h2 className="text-4xl sm:text-6xl leading-[1.0] text-[#F5F2EB]">
            {t.h2Pre}
            <span className="italic text-[#FFD074]">{t.h2Em}</span>
          </h2>
        </motion.div>

        <div className="rounded-3xl overflow-hidden border border-white/10">
          <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden">
            <img src="./images/day-in-2038.jpg" alt={t.imgAlt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080D] via-[#06080D]/20 to-transparent" />
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 px-3.5 py-1.5 rounded-full bg-[#06080D]/75 backdrop-blur-md border border-white/15 text-[11px] font-mono-tech text-[#FFD074]">
              {t.badge}
            </div>
          </div>

          <div className="bg-[#0B0F18]/95 border-t border-white/10 p-6 sm:p-8">
            <div className="grid grid-cols-4 gap-2 mb-6">
              {t.moments.map((m, idx) => {
                const MIcon = ICONS[idx] ?? Sun
                const active = idx === index
                return (
                  <button
                    key={m.time}
                    onClick={() => setIndex(idx)}
                    className={`py-2.5 px-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      active
                        ? 'bg-[#F5A623] border-[#F5A623] text-[#06080D] font-semibold'
                        : 'bg-white/[0.02] border-white/8 text-[#8B97AD] hover:text-[#F5F2EB]'
                    }`}
                  >
                    <MIcon className="w-3.5 h-3.5" />
                    <span className="font-mono-tech text-xs sm:text-sm">{m.time}</span>
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="popLayout">
              <motion.div
                key={`${lang}-${current.time}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="max-w-2xl">
                  <h3 className="font-display text-3xl text-[#F5F2EB] mb-1.5">{current.title}</h3>
                  <p className="text-sm sm:text-base text-[#C7D0E0] leading-relaxed">{current.line}</p>
                </div>
                <div className="px-4 py-2.5 rounded-xl bg-[#34D399]/10 border border-[#34D399]/25 text-xs font-mono-tech text-[#34D399] shrink-0">
                  {current.shift}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
