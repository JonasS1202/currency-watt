import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, RotateCcw, Cpu, Bot, Sun, TrendingDown } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY, formatMoney, formatNum } from '../i18n/translations'

export function RecursiveLoopSection() {
  const { lang } = useLang()
  const t = COPY.recursive[lang]

  const [doublingMonths, setDoublingMonths] = useState(12)
  const [yearOffset, setYearOffset] = useState(4)
  const [playing, setPlaying] = useState(false)
  const loopCanvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    if (!playing) return
    if (yearOffset >= 10) {
      setPlaying(false)
      return
    }
    const id = setInterval(() => {
      setYearOffset((prev) => {
        if (prev >= 10) {
          setPlaying(false)
          return 10
        }
        return Number((prev + 0.1).toFixed(2))
      })
    }, 65)
    return () => clearInterval(id)
  }, [playing, yearOffset])

  const currentYear = 2026 + yearOffset
  const startFleet = 15_000
  const doublings = (yearOffset * 12) / doublingMonths
  const rawFleet = startFleet * Math.pow(2, doublings)
  const robotFleet = Math.min(rawFleet, 5_000_000_000)

  const unitPrice = Math.max(850, Math.round(32_000 * Math.pow(Math.max(1, robotFleet / startFleet), -0.26)))
  const gdpMultiplier = 1 + Math.min(11.5, Math.pow(robotFleet / 1_000_000, 0.36) * 0.65)

  useEffect(() => {
    const canvas = loopCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    let tick = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const speed = 0.008 + (yearOffset / 10) * 0.028

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      const cx = w / 2
      const cy = h / 2
      const rx = Math.min(w * 0.33, 155)
      const ry = Math.min(h * 0.32, 125)

      ctx.clearRect(0, 0, w, h)

      ctx.save()
      ctx.beginPath()
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(245, 166, 35, 0.22)'
      ctx.lineWidth = 2
      ctx.stroke()

      ctx.beginPath()
      ctx.ellipse(cx, cy, rx * 0.72, ry * 0.72, 0, 0, Math.PI * 2)
      ctx.setLineDash([4, 8])
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.22)'
      ctx.lineWidth = 1.2
      ctx.stroke()
      ctx.setLineDash([])

      const pulseCount = 14
      for (let i = 0; i < pulseCount; i++) {
        const angle = tick + (i / pulseCount) * Math.PI * 2
        const px = cx + Math.cos(angle) * rx
        const py = cy + Math.sin(angle) * ry
        const isGold = i % 2 === 0

        const grad = ctx.createRadialGradient(px, py, 0, px, py, 14)
        grad.addColorStop(0, isGold ? 'rgba(255, 208, 116, 0.95)' : 'rgba(56, 189, 248, 0.9)')
        grad.addColorStop(1, 'rgba(245, 166, 35, 0)')

        ctx.beginPath()
        ctx.arc(px, py, 14, 0, Math.PI * 2)
        ctx.fillStyle = grad
        ctx.fill()

        ctx.beginPath()
        ctx.arc(px, py, 3, 0, Math.PI * 2)
        ctx.fillStyle = isGold ? '#FFD074' : '#38BDF8'
        ctx.fill()
      }

      const coreRadius = 24 + (yearOffset / 10) * 18 + Math.sin(tick * 4) * 3
      const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, coreRadius * 1.9)
      coreGrad.addColorStop(0, 'rgba(255, 208, 116, 0.55)')
      coreGrad.addColorStop(0.55, 'rgba(245, 166, 35, 0.16)')
      coreGrad.addColorStop(1, 'rgba(6, 8, 13, 0)')
      ctx.beginPath()
      ctx.arc(cx, cy, coreRadius * 1.9, 0, Math.PI * 2)
      ctx.fillStyle = coreGrad
      ctx.fill()

      ctx.restore()
      tick += speed
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [yearOffset])

  const formatFleet = (n: number) => {
    if (n >= 1_000_000_000) return `${formatNum(n / 1_000_000_000, lang, 2)} ${t.billionShort}`
    if (n >= 1_000_000) return `${formatNum(n / 1_000_000, lang, 1)} ${t.millionShort}`
    return formatNum(Math.round(n), lang)
  }

  const maxLog = Math.log10(5_000_000_000)
  const minLog = Math.log10(startFleet)
  const svgPoints = Array.from({ length: 41 }, (_, idx) => {
    const yOff = (idx / 40) * 10
    const d = (yOff * 12) / doublingMonths
    const f = Math.min(5_000_000_000, startFleet * Math.pow(2, d))
    const normLinear = f / 1_200_000_000
    const normLog = (Math.log10(f) - minLog) / (maxLog - minLog)
    const yVal = Math.min(1, normLinear * 0.65 + Math.pow(normLog, 3) * 0.35)
    const x = 16 + (yOff / 10) * 348
    const y = 148 - yVal * 128
    return { x, y, yOff }
  })

  const fullPath = svgPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  const activePoint =
    svgPoints.reduce((prev, curr) =>
      Math.abs(curr.yOff - yearOffset) < Math.abs(prev.yOff - yearOffset) ? curr : prev
    ) ?? svgPoints[0]

  return (
    <section id="schleife" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-14"
        >
          <div className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#F5A623] mb-3">
            {t.kicker}
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#F5F2EB] mb-5">
            {t.h2Pre}
            <span className="italic text-[#FFD074]">{t.h2Em}</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A6B0C3] leading-relaxed">
            {t.introPre} <strong className="text-[#F5F2EB]">{t.introStrong}</strong>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden border border-white/10 min-h-[340px] sm:min-h-[420px] group">
            <img
              src="./images/recursive-factory.jpg"
              alt={t.imgAlt}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080D]/90 via-[#06080D]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#FFD074] mb-1.5">
                {t.imgKicker}
              </div>
              <p className="text-sm sm:text-base text-[#F5F2EB] max-w-xl leading-relaxed">
                {t.imgCaption}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 relative flex flex-col justify-between min-h-[380px]">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-xs uppercase tracking-widest text-[#A6B0C3]">
                {t.loopLabel}
              </span>
              <span className="font-mono-tech text-xs text-[#FFD074]">
                {t.rpmLabel} {formatNum(1 + yearOffset * 0.4, lang, 1)}×
              </span>
            </div>

            <div className="relative flex-1 my-2 min-h-[260px]">
              <canvas ref={loopCanvasRef} className="absolute inset-0 w-full h-full" />

              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#FFD074]">
                    {t.yearLabel} {Math.floor(currentYear)}
                  </div>
                  <div className="text-lg font-mono-tech font-bold text-[#F5F2EB]">
                    {formatFleet(robotFleet)}
                  </div>
                  <div className="text-[10px] text-[#A6B0C3]">{t.activeBots}</div>
                </div>
              </div>

              <div className="absolute top-1 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-[#0D111A]/90 border border-[#38BDF8]/40 flex items-center gap-1.5 text-xs">
                <Cpu className="w-3.5 h-3.5 text-[#38BDF8]" />
                <span className="font-medium text-[#F5F2EB]">{t.nodeAI}</span>
              </div>

              <div className="absolute right-0 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-[#0D111A]/90 border border-[#F5A623]/40 flex items-center gap-1.5 text-xs">
                <Bot className="w-3.5 h-3.5 text-[#FFD074]" />
                <span className="font-medium text-[#F5F2EB]">{t.nodeBots}</span>
              </div>

              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-[#0D111A]/90 border border-[#F5A623]/45 flex items-center gap-1.5 text-xs">
                <Sun className="w-3.5 h-3.5 text-[#F5A623]" />
                <span className="font-medium text-[#F5F2EB]">{t.nodeSolar}</span>
              </div>

              <div className="absolute left-0 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-[#0D111A]/90 border border-[#34D399]/40 flex items-center gap-1.5 text-xs">
                <TrendingDown className="w-3.5 h-3.5 text-[#34D399]" />
                <span className="font-medium text-[#F5F2EB]">{t.nodeCost}</span>
              </div>
            </div>

            <p className="text-xs text-[#8B97AD] text-center">{t.loopHint}</p>
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-6 sm:p-8 solar-glow">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[#FFD074] mb-1">
                {t.simKicker}
              </div>
              <h3 className="font-sans text-xl sm:text-2xl font-semibold text-[#F5F2EB]">
                {t.simTitle}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {t.doublingOpts.map((opt) => (
                <button
                  key={opt.months}
                  onClick={() => setDoublingMonths(opt.months)}
                  className={`px-3.5 py-2 rounded-full text-xs font-mono-tech transition-all cursor-pointer border ${
                    doublingMonths === opt.months
                      ? 'bg-[#F5A623]/20 border-[#F5A623]/60 text-[#FFD074]'
                      : 'bg-white/[0.03] border-white/10 text-[#A6B0C3] hover:text-[#F5F2EB]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 bg-[#06080D]/80 rounded-2xl border border-white/8 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 text-xs font-mono-tech text-[#8B97AD] mb-2">
                <span>{t.chartHeader}</span>
                <span className="text-[#FFD074] text-right">
                  {robotFleet < 500_000 ? t.phase1 : robotFleet < 25_000_000 ? t.phase2 : t.phase3}
                </span>
              </div>

              <svg viewBox="0 0 380 165" className="w-full h-44 sm:h-52 overflow-visible">
                <defs>
                  <linearGradient id="curveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#38BDF8" />
                    <stop offset="55%" stopColor="#F5A623" />
                    <stop offset="100%" stopColor="#FFD074" />
                  </linearGradient>
                  <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#F5A623" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#F5A623" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[30, 70, 110, 148].map((gy) => (
                  <line key={gy} x1="16" y1={gy} x2="364" y2={gy} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                ))}

                <path d={`${fullPath} L 364 148 L 16 148 Z`} fill="url(#areaGrad)" />
                <path d={fullPath} fill="none" stroke="url(#curveGrad)" strokeWidth="3" strokeLinecap="round" />

                <line
                  x1={activePoint.x}
                  y1={16}
                  x2={activePoint.x}
                  y2={148}
                  stroke="rgba(255, 208, 116, 0.45)"
                  strokeDasharray="3 4"
                  strokeWidth="1.2"
                />
                <circle cx={activePoint.x} cy={activePoint.y} r="7" fill="#06080D" stroke="#FFD074" strokeWidth="3" />
                <circle cx={activePoint.x} cy={activePoint.y} r="14" fill="rgba(245, 166, 35, 0.25)" />

                {[2026, 2028, 2030, 2032, 2034, 2036].map((yr, idx) => (
                  <text
                    key={yr}
                    x={16 + (idx / 5) * 348}
                    y={162}
                    textAnchor="middle"
                    fill="#7D89A0"
                    fontSize="10"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {yr}
                  </text>
                ))}
              </svg>

              <div className="mt-4 flex items-center gap-3">
                <button
                  onClick={() => {
                    if (yearOffset >= 10) setYearOffset(0)
                    setPlaying(!playing)
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F5A623] hover:bg-[#FFD074] text-[#06080D] text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  {playing ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                  {playing ? t.pause : t.play}
                </button>
                <input
                  type="range"
                  min={0}
                  max={10}
                  step={0.1}
                  value={yearOffset}
                  onChange={(e) => {
                    setPlaying(false)
                    setYearOffset(Number(e.target.value))
                  }}
                  className="flex-1 solar-slider"
                />
                <button
                  onClick={() => {
                    setPlaying(false)
                    setYearOffset(0)
                  }}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#A6B0C3] cursor-pointer"
                  aria-label={t.resetAria}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#06080D]/70 border border-white/8 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono-tech uppercase text-[#8B97AD]">{t.kpiFleet}</div>
                  <div className="text-2xl sm:text-3xl font-mono-tech font-bold text-[#FFD074] mt-0.5">
                    {formatFleet(robotFleet)}
                  </div>
                </div>
                <div className="text-right font-mono-tech text-xs text-[#A6B0C3]">
                  {t.yearLabel} <span className="text-[#F5F2EB] font-semibold text-base">{Math.floor(currentYear)}</span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#06080D]/70 border border-white/8 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono-tech uppercase text-[#8B97AD]">{t.kpiPrice}</div>
                  <div className="text-2xl sm:text-3xl font-mono-tech font-bold text-[#34D399] mt-0.5">
                    ~{formatMoney(unitPrice, lang)}
                  </div>
                </div>
                <div className="text-right text-xs text-[#8B97AD] max-w-[120px]">
                  {unitPrice > 12000 ? t.priceTier1 : unitPrice > 4000 ? t.priceTier2 : t.priceTier3}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#06080D]/70 border border-white/8 flex items-center justify-between">
                <div>
                  <div className="text-[11px] font-mono-tech uppercase text-[#8B97AD]">{t.kpiGdp}</div>
                  <div className="text-2xl sm:text-3xl font-mono-tech font-bold text-[#38BDF8] mt-0.5">
                    {formatNum(gdpMultiplier, lang, 1)}×{' '}
                    <span className="text-sm font-normal text-[#A6B0C3]">{t.todaySuffix}</span>
                  </div>
                </div>
                <div className="text-right text-xs text-[#8B97AD] max-w-[130px]">{t.gdpNote}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
