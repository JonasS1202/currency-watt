import { useState } from 'react'
import { motion } from 'framer-motion'
import { Home, Apple, Bot, HeartPulse } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY, formatMoney, formatNum } from '../i18n/translations'

const ITEM_ICONS: Record<string, typeof Home> = {
  robot: Bot,
  house: Home,
  food: Apple,
  health: HeartPulse,
}

export function PriceXRaySection() {
  const { lang } = useLang()
  const t = COPY.priceXray[lang]

  const [selectedId, setSelectedId] = useState<string>('robot')
  const [automation, setAutomation] = useState<number>(20)

  const item = t.items.find((i) => i.id === selectedId) ?? t.items[0]

  const laborRemainingFactor = Math.pow(1 - automation / 100, 1.8)
  const energyPriceFactor = 1 - (automation / 100) * 0.82

  const currentLabor = item.todayPrice * (item.laborShare / 100) * laborRemainingFactor
  const currentEnergy = item.todayPrice * (item.energyShare / 100) * energyPriceFactor
  const currentTotal = currentLabor + currentEnergy
  const reductionPct = Math.round((1 - currentTotal / item.todayPrice) * 100)

  return (
    <section id="denkfehler" className="relative py-24 sm:py-32 px-4 sm:px-6 border-t border-white/6">
      <div className="max-w-6xl mx-auto">
        {/* Crisp Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-12"
        >
          <div className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#F5A623] mb-3">
            {t.kicker}
          </div>
          <h2 className="text-4xl sm:text-6xl leading-[1.0] text-[#F5F2EB] mb-4">
            {t.h2Pre}
            <span className="italic text-[#FFD074]">{t.h2Em}</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A6B0C3] leading-relaxed">{t.lead}</p>
        </motion.div>

        {/* Minimal 4-Wave Precedent Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {t.waves.map((w) => (
            <div
              key={w.label}
              className={`px-4 py-3.5 rounded-2xl border ${
                w.active
                  ? 'bg-[#F5A623]/12 border-[#F5A623]/45'
                  : 'bg-white/[0.02] border-white/8'
              }`}
            >
              <div className="text-[11px] font-mono-tech uppercase tracking-wider text-[#94A3B8] mb-1">
                {w.label}
              </div>
              <div
                className={`text-xl sm:text-2xl font-mono-tech font-bold ${
                  w.active ? 'text-[#FFD074]' : 'text-[#F5F2EB]'
                }`}
              >
                {w.metric}
              </div>
              <div className="text-xs text-[#8B97AD] mt-0.5">{w.sub}</div>
            </div>
          ))}
        </div>

        {/* Unified Single-Card Interactive Price X-Ray */}
        <div className="glass-panel rounded-3xl p-6 sm:p-9 solar-glow mb-6">
          {/* Top Row: Item Pills + Live Price Readout */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b border-white/8">
            <div className="flex flex-wrap gap-2">
              {t.items.map((entry) => {
                const Icon = ITEM_ICONS[entry.id] ?? Bot
                const active = entry.id === item.id
                return (
                  <button
                    key={entry.id}
                    onClick={() => setSelectedId(entry.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#F5A623] border-[#F5A623] text-[#06080D] font-semibold'
                        : 'bg-white/[0.04] border-white/10 text-[#C7D0E0] hover:border-white/25'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{entry.label}</span>
                  </button>
                )
              })}
            </div>

            <div className="flex items-baseline gap-3 lg:text-right">
              <span className="text-xs font-mono-tech text-[#7D89A0] line-through">
                {t.todayTag} {formatMoney(item.todayPrice, lang)}
              </span>
              <span className="text-4xl sm:text-5xl font-mono-tech font-bold text-[#F5F2EB]">
                {formatMoney(currentTotal, lang)}
              </span>
              {reductionPct > 0 && (
                <span className="px-2.5 py-1 rounded-full bg-[#34D399]/15 text-[#34D399] font-mono-tech text-xs font-semibold">
                  −{reductionPct}%
                </span>
              )}
            </div>
          </div>

          {/* Slider */}
          <div className="py-7">
            <div className="flex items-center justify-between mb-3">
              <label
                htmlFor="auto-slider"
                className="text-xs font-mono-tech uppercase tracking-widest text-[#FFD074]"
              >
                {t.sliderLabel}
              </label>
              <span className="font-mono-tech text-2xl font-bold text-[#FFD074]">{automation}%</span>
            </div>
            <input
              id="auto-slider"
              type="range"
              min={0}
              max={100}
              value={automation}
              onChange={(e) => setAutomation(Number(e.target.value))}
              className="w-full solar-slider"
            />
            <div className="flex justify-between text-[11px] font-mono-tech text-[#7D89A0] mt-2">
              <span>{t.tick0}</span>
              <span>{t.tick50}</span>
              <span>{t.tick100}</span>
            </div>
          </div>

          {/* 3 Clean Cost Bars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#06080D]/60 border border-white/6">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#94A3B8]">{t.barAtoms}</span>
                <span className="font-mono-tech text-[#34D399] font-semibold">{t.barAtomsVal}</span>
              </div>
              <div className="h-2 rounded-full bg-white/6 overflow-hidden">
                <div className="h-full w-1 bg-[#34D399]" />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#06080D]/60 border border-white/6">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#94A3B8]">{t.barLabor}</span>
                <span className="font-mono-tech text-[#FB7185] font-semibold">
                  {formatMoney(currentLabor, lang)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/6 overflow-hidden">
                <motion.div
                  animate={{ width: `${Math.max(1, (currentLabor / item.todayPrice) * 100)}%` }}
                  transition={{ type: 'spring', stiffness: 130, damping: 22 }}
                  className="h-full rounded-full bg-[#FB7185]"
                />
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#06080D]/60 border border-white/6">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-[#94A3B8]">
                  {t.barEnergy} ({formatNum(item.kwh, lang)} kWh)
                </span>
                <span className="font-mono-tech text-[#FFD074] font-semibold">
                  {formatMoney(currentEnergy, lang)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-white/6 overflow-hidden">
                <motion.div
                  animate={{ width: `${Math.max(2, (currentEnergy / item.todayPrice) * 100)}%` }}
                  transition={{ type: 'spring', stiffness: 130, damping: 22 }}
                  className="h-full rounded-full bg-[#F5A623]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Crisp 3-Fact Physics Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {t.facts.map((f) => (
            <div key={f.value} className="px-5 py-4 rounded-2xl bg-white/[0.02] border border-white/8">
              <div className="font-mono-tech text-base font-bold text-[#38BDF8] mb-0.5">{f.value}</div>
              <div className="text-xs text-[#A6B0C3]">{f.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
