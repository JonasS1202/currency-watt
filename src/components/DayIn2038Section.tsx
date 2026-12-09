import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sunrise, Sun, Compass, Utensils, MoonStar } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY } from '../i18n/translations'

const MOMENT_META = [
  { icon: Sunrise, accent: 'from-amber-500/20 via-orange-500/10 to-transparent' },
  { icon: Sun, accent: 'from-yellow-400/20 via-amber-500/10 to-transparent' },
  { icon: Compass, accent: 'from-sky-400/20 via-cyan-500/10 to-transparent' },
  { icon: Utensils, accent: 'from-orange-500/22 via-rose-500/10 to-transparent' },
  { icon: MoonStar, accent: 'from-indigo-500/25 via-sky-500/10 to-transparent' },
]

export function DayIn2038Section() {
  const { lang } = useLang()
  const t = COPY.day2038[lang]

  const [index, setIndex] = useState(3)
  const current = t.moments[index]
  const meta = MOMENT_META[index]
  const Icon = meta.icon

  return (
    <section
      id="jahr2038"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-12"
        >
          <div className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#F5A623] mb-3">
            {t.kicker}
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#F5F2EB] mb-5">
            {t.h2Pre}
            <span className="italic text-[#FFD074]">{t.h2Em}</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A6B0C3] leading-relaxed">
            {t.introPre} <strong className="text-[#F5F2EB]">{t.introStrong}</strong> {t.introPost}
          </p>
        </motion.div>

        <div className="relative rounded-3xl overflow-hidden border border-white/10 mb-8">
          <div className="relative aspect-[16/9] sm:aspect-[21/10] w-full overflow-hidden">
            <img src="./images/day-in-2038.jpg" alt={t.imgAlt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080D] via-[#06080D]/25 to-transparent" />
            <div className={`absolute inset-0 bg-gradient-to-r ${meta.accent} transition-all duration-700`} />

            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#06080D]/75 backdrop-blur-md border border-white/15 text-xs font-mono-tech text-[#FFD074]">
              <span>{t.imgBadge}</span>
            </div>
          </div>

          <div className="bg-[#0B0F18]/95 backdrop-blur-xl border-t border-white/10 p-6 sm:p-8">
            <div className="grid grid-cols-5 gap-2 mb-7">
              {t.moments.map((m, idx) => {
                const MIcon = MOMENT_META[idx].icon
                const active = idx === index
                return (
                  <button
                    key={m.time}
                    onClick={() => setIndex(idx)}
                    className={`py-2.5 px-2 sm:px-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1 ${
                      active
                        ? 'bg-[#F5A623]/18 border-[#F5A623]/60 text-[#FFD074] shadow-[0_0_20px_rgba(245,166,35,0.2)]'
                        : 'bg-white/[0.02] border-white/8 text-[#8B97AD] hover:text-[#F5F2EB] hover:border-white/20'
                    }`}
                  >
                    <MIcon className="w-4 h-4" />
                    <span className="font-mono-tech text-xs sm:text-sm font-semibold">{m.time}</span>
                  </button>
                )
              })}
            </div>

            <AnimatePresence mode="popLayout">
              <motion.div
                key={`${lang}-${current.time}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-2 text-xs font-mono-tech uppercase tracking-widest text-[#FFD074] mb-2">
                    <Icon className="w-4 h-4" />
                    <span>
                      {current.time}
                      {t.clockSuffix} · {current.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl text-[#F5F2EB] mb-3">{current.title}</h3>
                  <p className="text-sm sm:text-base text-[#C7D0E0] leading-relaxed">{current.scene}</p>
                </div>

                <div className="lg:col-span-4 p-5 rounded-2xl bg-[#06080D]/80 border border-[#F5A623]/25">
                  <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#34D399] mb-2">
                    {t.diffLabel}
                  </div>
                  <p className="text-xs sm:text-sm text-[#E2E8F0] leading-relaxed">{current.shift}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
