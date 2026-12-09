import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mountain,
  Wallet,
  Brain,
  ShieldAlert,
  Coins,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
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
  const [checkedIds, setCheckedIds] = useState<string[]>([])

  const current = t.objections.find((o) => o.id === activeId) ?? t.objections[0]
  const Icon = OBJECTION_ICONS[current.id] ?? Mountain

  const toggleChecked = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <section
      id="skeptiker"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/6 bg-gradient-to-b from-[#06080D] via-[#0A0E17] to-[#06080D]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-3xl">
            <div className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#F5A623] mb-3">
              {t.kicker}
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#F5F2EB] mb-4">
              {t.h2Pre}
              <span className="italic text-[#FFD074]">{t.h2Em}</span>
            </h2>
            <p className="text-base sm:text-lg text-[#A6B0C3] leading-relaxed">{t.intro}</p>
          </div>

          <div className="glass-panel rounded-2xl px-4 py-3 flex items-center gap-3 shrink-0 self-start lg:self-end">
            <Sparkles className="w-4 h-4 text-[#FFD074]" />
            <div className="text-xs">
              <span className="font-mono-tech text-[#FFD074] font-semibold">{checkedIds.length} / 5</span>
              <span className="text-[#A6B0C3] ml-1.5">{t.checkedSuffix}</span>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-wrap gap-2.5 mb-8">
          {t.objections.map((obj, idx) => {
            const TabIcon = OBJECTION_ICONS[obj.id] ?? Mountain
            const active = obj.id === activeId
            const done = checkedIds.includes(obj.id)
            return (
              <button
                key={obj.id}
                onClick={() => setActiveId(obj.id)}
                className={`px-4 py-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 cursor-pointer ${
                  active
                    ? 'bg-[#F5A623]/16 border-[#F5A623]/55 text-[#F5F2EB] shadow-[0_0_28px_rgba(245,166,35,0.2)]'
                    : 'bg-white/[0.03] border-white/10 text-[#A6B0C3] hover:border-white/25 hover:text-[#F5F2EB]'
                }`}
              >
                <TabIcon className={`w-4 h-4 ${active ? 'text-[#FFD074]' : 'text-[#8B97AD]'}`} />
                <span className="text-xs sm:text-sm font-medium">
                  <span className="font-mono-tech text-[10px] opacity-60 mr-1.5">0{idx + 1}</span>
                  {obj.tabLabel}
                </span>
                {done && <CheckCircle2 className="w-4 h-4 text-[#34D399]" />}
              </button>
            )
          })}
        </div>

        <AnimatePresence mode="popLayout">
          <motion.div
            key={`${lang}-${current.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="glass-panel rounded-3xl p-6 sm:p-10 solar-glow"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FB7185]/12 border border-[#FB7185]/30 text-[#FB7185] text-[11px] font-mono-tech uppercase tracking-wider mb-3">
                  {t.mythBadge}
                </div>
                <blockquote className="text-lg sm:text-xl text-[#D4DCEB] italic mb-6 pl-4 border-l-2 border-[#FB7185]/60">
                  {current.mythQuote}
                </blockquote>

                <div className="flex items-center gap-2.5 mb-2">
                  <Icon className="w-5 h-5 text-[#FFD074]" />
                  <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FFD074]">
                    {t.fpLabel}
                  </span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl text-[#F5F2EB] leading-tight mb-4">
                  {current.firstPrinciplesTitle}
                </h3>
                <p className="text-sm sm:text-base text-[#C7D0E0] leading-relaxed mb-7">{current.lead}</p>

                {/* Bonus Visual Split inside Tab 5 (UHI vs UBI): Inflation vs Deflation */}
                {current.id === 'geld' && (
                  <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-[#06080D]/80 border border-[#F5A623]/25">
                    <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#FFD074] mb-3">
                      {t.deflationCompare.title}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-[#FB7185]/8 border border-[#FB7185]/25">
                        <div className="font-mono-tech text-[10px] text-[#FB7185] font-semibold mb-1">
                          {t.deflationCompare.leftTag}
                        </div>
                        <p className="text-xs text-[#D4DCEB] leading-relaxed">{t.deflationCompare.leftText}</p>
                      </div>
                      <div className="p-3.5 rounded-xl bg-[#34D399]/10 border border-[#34D399]/30">
                        <div className="font-mono-tech text-[10px] text-[#34D399] font-semibold mb-1">
                          {t.deflationCompare.rightTag}
                        </div>
                        <p className="text-xs text-[#E2E8F0] leading-relaxed">{t.deflationCompare.rightText}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {current.points.map((pt) => (
                    <div key={pt.title} className="p-4 sm:p-5 rounded-2xl bg-[#06080D]/65 border border-white/8">
                      <h4 className="text-sm sm:text-base font-semibold text-[#F5F2EB] mb-1.5">{pt.title}</h4>
                      <p className="text-xs sm:text-sm text-[#A6B0C3] leading-relaxed">{pt.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between gap-5">
                <div className="space-y-5">
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-[#F5A623]/14 via-[#F5A623]/6 to-transparent border border-[#F5A623]/30">
                    <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#FFD074] mb-2">
                      {t.statLabel}
                    </div>
                    <div className="text-3xl sm:text-4xl font-mono-tech font-bold text-[#F5F2EB] mb-1">
                      {current.ahaStat.value}
                    </div>
                    <div className="text-sm font-semibold text-[#FFD074] mb-3">{current.ahaStat.label}</div>
                    <p className="text-xs text-[#C7D0E0] leading-relaxed">{current.ahaStat.sub}</p>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#06080D]/70 border border-white/8">
                    <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#38BDF8] mb-2">
                      {t.pointLabel}
                    </div>
                    <p className="text-sm text-[#F5F2EB] leading-relaxed font-light">“{current.analogy}”</p>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2">
                  <button
                    onClick={() => toggleChecked(current.id)}
                    className={`w-full py-3.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer border ${
                      checkedIds.includes(current.id)
                        ? 'bg-[#34D399]/18 border-[#34D399]/50 text-[#34D399]'
                        : 'bg-[#F5A623] hover:bg-[#FFD074] border-transparent text-[#06080D]'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    {checkedIds.includes(current.id) ? t.btnDone : t.btnMark}
                  </button>

                  <button
                    onClick={() => {
                      const nextIdx = (t.objections.findIndex((o) => o.id === activeId) + 1) % t.objections.length
                      setActiveId(t.objections[nextIdx].id)
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-[#A6B0C3] hover:text-[#F5F2EB] text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>{t.btnNext}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
