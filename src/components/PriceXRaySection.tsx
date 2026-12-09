import { useState } from 'react'
import { motion } from 'framer-motion'
import { Home, Apple, Bot, HeartPulse, Zap, Layers, ArrowRight, History, UserCheck } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY, formatMoney, formatNum } from '../i18n/translations'

const ITEM_ICONS: Record<string, typeof Home> = {
  house: Home,
  food: Apple,
  robot: Bot,
  health: HeartPulse,
}

export function PriceXRaySection() {
  const { lang } = useLang()
  const t = COPY.priceXray[lang]

  const [selectedId, setSelectedId] = useState<string>('robot')
  const [automation, setAutomation] = useState<number>(15)

  const item = t.items.find((i) => i.id === selectedId) ?? t.items[2]

  const laborRemainingFactor = Math.pow(1 - automation / 100, 1.8)
  const energyPriceFactor = 1 - (automation / 100) * 0.82

  const todayLabor = item.todayPrice * (item.laborShare / 100)
  const todayEnergy = item.todayPrice * (item.energyShare / 100)

  const currentLabor = todayLabor * laborRemainingFactor
  const currentEnergy = todayEnergy * energyPriceFactor
  const currentTotal = currentLabor + currentEnergy
  const reductionPct = Math.round((1 - currentTotal / item.todayPrice) * 100)

  return (
    <section id="denkfehler" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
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
            {t.introPre} <strong className="text-[#F5F2EB]">{t.introStrong}</strong> {t.introMid}{' '}
            <span className="text-[#FFD074]">{t.introGold}</span> {t.introEnd}
          </p>
        </motion.div>

        {/* NEW PERSUASION UPGRADE: Historical Proof — 4 Waves of Cost Collapse */}
        <div className="glass-panel rounded-3xl p-5 sm:p-6 mb-8 border border-white/10">
          <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-widest text-[#38BDF8] mb-1.5">
            <History className="w-3.5 h-3.5" />
            <span>{t.wavesKicker}</span>
          </div>
          <p className="text-sm sm:text-base font-medium text-[#F5F2EB] mb-4">{t.wavesTitle}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {t.waves.map((w) => (
              <div
                key={w.num}
                className={`p-4 rounded-2xl border transition-all ${
                  w.active
                    ? 'bg-[#F5A623]/12 border-[#F5A623]/45 shadow-[0_0_24px_rgba(245,166,35,0.16)]'
                    : 'bg-[#06080D]/65 border-white/8'
                }`}
              >
                <div
                  className={`font-mono-tech text-[10px] uppercase tracking-widest mb-1 ${
                    w.active ? 'text-[#FFD074] font-semibold' : 'text-[#8B97AD]'
                  }`}
                >
                  {w.num}
                </div>
                <div className="text-sm font-semibold text-[#F5F2EB] mb-2">{w.name}</div>
                <div className="text-xs text-[#94A3B8] mb-1">{w.then}</div>
                <div className={`text-xs font-medium ${w.active ? 'text-[#FFD074]' : 'text-[#34D399]'}`}>
                  {w.now}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Price X-Ray Lab */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono-tech text-xs uppercase tracking-widest text-[#A6B0C3]">
                  {t.xrayLabel}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#F5A623]/12 border border-[#F5A623]/30 text-[11px] font-mono-tech text-[#FFD074]">
                  <Layers className="w-3 h-3" /> {t.interactive}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-8">
                {t.items.map((entry) => {
                  const Icon = ITEM_ICONS[entry.id] ?? Bot
                  const active = entry.id === item.id
                  return (
                    <button
                      key={entry.id}
                      onClick={() => setSelectedId(entry.id)}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'bg-[#F5A623]/15 border-[#F5A623]/55 text-[#F5F2EB] shadow-[0_0_24px_rgba(245,166,35,0.18)]'
                          : 'bg-white/[0.03] border-white/8 text-[#A6B0C3] hover:border-white/20 hover:text-[#F5F2EB]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 mb-2 ${active ? 'text-[#FFD074]' : 'text-[#8B97AD]'}`} />
                      <div className="text-xs font-semibold leading-tight">{entry.label}</div>
                    </button>
                  )
                })}
              </div>

              <div className="mb-8 p-5 rounded-2xl bg-[#06080D]/75 border border-white/8">
                <div className="flex items-end justify-between gap-4 mb-3">
                  <div>
                    <label
                      htmlFor="auto-slider"
                      className="block text-xs font-mono-tech uppercase tracking-wider text-[#FFD074] mb-1"
                    >
                      {t.sliderLabel}
                    </label>
                    <p className="text-xs text-[#8B97AD]">{t.sliderHint}</p>
                  </div>
                  <div className="text-3xl font-mono-tech font-bold text-[#FFD074] shrink-0">
                    {automation}%
                  </div>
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

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#A6B0C3]">{t.bar1}</span>
                    <span className="font-mono-tech text-[#34D399] font-semibold">{t.bar1Free}</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/5 border border-white/8 overflow-hidden">
                    <div className="h-full w-1 bg-[#34D399]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#A6B0C3]">{t.bar2}</span>
                    <span className="font-mono-tech text-[#FB7185] font-semibold">
                      {formatMoney(currentLabor, lang)}
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      animate={{ width: `${Math.max(0.6, (currentLabor / item.todayPrice) * 100)}%` }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#FB7185] to-[#F43F5E]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#A6B0C3]">
                      {t.bar3Pre} ({formatNum(item.kwhNeeded, lang)} kWh)
                    </span>
                    <span className="font-mono-tech text-[#FFD074] font-semibold">
                      {formatMoney(currentEnergy, lang)}
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      animate={{ width: `${Math.max(1.2, (currentEnergy / item.todayPrice) * 100)}%` }}
                      transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#F5A623] to-[#FFD074]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-white/8 text-xs sm:text-sm text-[#A6B0C3] leading-relaxed">
              {automation < 55 ? item.supplyChainNote : item.futureNote}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Dynamic Cost Collapse Card */}
            <div className="glass-panel rounded-3xl p-6 sm:p-8 flex-1 flex flex-col justify-between solar-glow relative overflow-hidden">
              <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#F5A623]/12 blur-3xl pointer-events-none" />
              <div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-[#A6B0C3] mb-4">
                  {t.resultLabel}
                </div>

                <div className="flex items-baseline gap-3 mb-2">
                  <span className="text-4xl sm:text-5xl font-mono-tech font-bold text-[#F5F2EB]">
                    {formatMoney(currentTotal, lang)}
                  </span>
                  {reductionPct > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-[#34D399]/15 border border-[#34D399]/35 text-[#34D399] font-mono-tech text-xs font-semibold">
                      −{reductionPct}%
                    </span>
                  )}
                </div>

                <div className="text-xs text-[#8B97AD] font-mono-tech mb-6">
                  {t.compareToday} <span className="line-through">{formatMoney(item.todayPrice, lang)}</span> ·{' '}
                  {t.energyEq}{' '}
                  <span className="text-[#FFD074]">{formatNum(item.kwhNeeded, lang)} kWh</span>
                </div>

                <div className="p-4 rounded-2xl bg-[#06080D]/70 border border-[#F5A623]/25">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#FFD074] mb-1.5">
                    <Zap className="w-4 h-4" />
                    <span>
                      {automation < 30
                        ? t.stageLowTitle
                        : automation < 85
                        ? t.stageMidTitle
                        : t.stageHighTitle}
                    </span>
                  </div>
                  <p className="text-xs text-[#C7D0E0] leading-relaxed">
                    {automation < 30 ? t.stageLowBody : automation < 85 ? t.stageMidBody : t.stageHighBody}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-[#A6B0C3]">
                <span>{t.footerLeft}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#F5A623]" />
                <span className="text-[#FFD074] font-medium">{t.footerRight}</span>
              </div>
            </div>

            {/* Auto vs Humanoid Robot + Why Humanoid Form */}
            <div className="glass-panel rounded-3xl p-6 border border-[#38BDF8]/20 space-y-4">
              <div>
                <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#38BDF8] mb-2">
                  {t.evKicker}
                </div>
                <h3 className="font-sans text-lg font-semibold text-[#F5F2EB] mb-3">
                  {t.evTitlePre}
                  <span className="text-[#FFD074]">{t.evTitleGold}</span>
                  {t.evTitlePost}
                </h3>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="p-3 rounded-xl bg-[#06080D]/70 border border-white/8">
                    <div className="text-[10px] font-mono-tech text-[#8B97AD] mb-0.5">{t.evCar}</div>
                    <div className="text-lg font-mono-tech font-bold text-[#F5F2EB]">
                      ~{formatNum(2000, lang)} kg
                    </div>
                    <div className="text-xs text-[#A6B0C3]">{t.evCarBat}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F5A623]/10 border border-[#F5A623]/30">
                    <div className="text-[10px] font-mono-tech text-[#FFD074] mb-0.5">{t.evBot}</div>
                    <div className="text-lg font-mono-tech font-bold text-[#FFD074]">~65 kg</div>
                    <div className="text-xs text-[#D6C39A]">{t.evBotBat}</div>
                  </div>
                </div>

                <p className="text-xs text-[#A6B0C3] leading-relaxed">
                  {t.evBodyPre} <strong className="text-[#F5F2EB]">{t.evBodyStrong}</strong>
                  {t.evBodyPost}
                </p>
              </div>

              <div className="pt-4 border-t border-white/8">
                <div className="flex items-center gap-1.5 font-mono-tech text-[11px] uppercase tracking-widest text-[#34D399] mb-1">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{t.humanoidKicker}</span>
                </div>
                <div className="text-sm font-semibold text-[#F5F2EB] mb-1">{t.humanoidTitle}</div>
                <p className="text-xs text-[#A6B0C3] leading-relaxed">{t.humanoidBody}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
