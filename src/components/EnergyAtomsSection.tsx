import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Sun, Recycle, Trash2, Sparkles, Atom } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY } from '../i18n/translations'

export function EnergyAtomsSection() {
  const { lang } = useLang()
  const t = COPY.energy[lang]

  const [mode, setMode] = useState<'linear' | 'circular'>('circular')
  const [solarScale, setSolarScale] = useState<'earth' | 'sun'>('earth')
  const atomCanvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = atomCanvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId = 0
    const resize = () => {
      canvas.width = canvas.offsetWidth * window.devicePixelRatio
      canvas.height = canvas.offsetHeight * window.devicePixelRatio
      ctx.setTransform(window.devicePixelRatio, 0, 0, window.devicePixelRatio, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)

    const colors = ['#FFD074', '#38BDF8', '#34D399', '#F5A623', '#E2E8F0']
    const atoms = Array.from({ length: 75 }, (_, i) => ({
      angle: (i / 75) * Math.PI * 2,
      radiusOffset: (Math.random() - 0.5) * 38,
      speed: 0.008 + Math.random() * 0.012,
      x: Math.random() * 400,
      y: Math.random() * 220,
      color: colors[i % colors.length],
      size: 2.2 + Math.random() * 2.2,
      phase: Math.random() * Math.PI * 2,
    }))

    let tick = 0
    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      ctx.strokeStyle = 'rgba(255,255,255,0.03)'
      ctx.lineWidth = 1
      for (let x = 0; x < w; x += 36) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, h)
        ctx.stroke()
      }

      if (mode === 'circular') {
        const cx = w / 2
        const cy = h / 2
        const rx = Math.min(w * 0.36, 175)
        const ry = Math.min(h * 0.34, 85)

        ctx.beginPath()
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.25)'
        ctx.lineWidth = 1.8
        ctx.stroke()

        const beamGrad = ctx.createLinearGradient(cx, 0, cx, cy)
        beamGrad.addColorStop(0, 'rgba(255, 208, 116, 0.45)')
        beamGrad.addColorStop(1, 'rgba(255, 208, 116, 0)')
        ctx.fillStyle = beamGrad
        ctx.beginPath()
        ctx.moveTo(cx - 24, 0)
        ctx.lineTo(cx + 24, 0)
        ctx.lineTo(cx + 75, cy)
        ctx.lineTo(cx - 75, cy)
        ctx.closePath()
        ctx.fill()

        for (const a of atoms) {
          a.angle += a.speed
          const targetX = cx + Math.cos(a.angle) * (rx + a.radiusOffset * 0.45)
          const targetY = cy + Math.sin(a.angle) * (ry + a.radiusOffset * 0.35)
          a.x += (targetX - a.x) * 0.08
          a.y += (targetY - a.y) * 0.08

          ctx.beginPath()
          ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2)
          ctx.fillStyle = a.color
          ctx.fill()
        }

        ctx.fillStyle = '#FFD074'
        ctx.font = '600 11px "JetBrains Mono", monospace'
        ctx.textAlign = 'center'
        ctx.fillText(t.canvasSolarTop, cx, 22)

        ctx.fillStyle = '#A6B0C3'
        ctx.font = '500 10px "JetBrains Mono", monospace'
        ctx.fillText(t.canvasCircularBot, cx, h - 14)
      } else {
        for (let i = 0; i < atoms.length; i++) {
          const a = atoms[i]
          const progress = (tick * 0.005 + i / atoms.length) % 1
          const targetX = 24 + progress * (w - 56)
          const spread = progress > 0.65 ? (progress - 0.65) * 190 : 12
          const targetY =
            progress > 0.65
              ? h * 0.55 + Math.sin(a.phase * 3) * Math.min(spread, h * 0.34)
              : h * 0.5 + Math.sin(a.phase + tick * 0.04) * 14

          a.x += (targetX - a.x) * 0.14
          a.y += (targetY - a.y) * 0.14

          ctx.beginPath()
          ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2)
          ctx.fillStyle = progress > 0.7 ? 'rgba(148, 163, 184, 0.55)' : a.color
          ctx.fill()
        }

        ctx.fillStyle = '#FB7185'
        ctx.font = '600 11px "JetBrains Mono", monospace'
        ctx.textAlign = 'center'
        ctx.fillText(t.canvasLinearBot, w / 2, h - 14)
      }

      tick++
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [mode, t.canvasSolarTop, t.canvasCircularBot, t.canvasLinearBot])

  return (
    <section id="energie" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/6">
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
            {t.introPre} <strong className="text-[#F5F2EB]">{t.introStrong}</strong> {t.introPost}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-white/10 min-h-[340px]">
            <img src="./images/solar-atoms.jpg" alt={t.imgAlt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080D]/90 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <div className="font-mono-tech text-[11px] uppercase tracking-widest text-[#38BDF8] mb-1">
                {t.imgKicker}
              </div>
              <p className="text-sm text-[#F5F2EB] leading-relaxed">{t.imgCaption}</p>
            </div>
          </div>

          <div className="lg:col-span-6 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="font-mono-tech text-xs uppercase tracking-widest text-[#FFD074] flex items-center gap-1.5">
                  <Sun className="w-4 h-4" /> {t.budgetLabel}
                </span>
                <div className="flex rounded-full bg-white/5 p-1 border border-white/8 text-[11px] font-mono-tech">
                  <button
                    onClick={() => setSolarScale('earth')}
                    className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                      solarScale === 'earth' ? 'bg-[#F5A623] text-[#06080D] font-semibold' : 'text-[#A6B0C3]'
                    }`}
                  >
                    {t.tabEarth}
                  </button>
                  <button
                    onClick={() => setSolarScale('sun')}
                    className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                      solarScale === 'sun' ? 'bg-[#F5A623] text-[#06080D] font-semibold' : 'text-[#A6B0C3]'
                    }`}
                  >
                    {t.tabSun}
                  </button>
                </div>
              </div>

              {solarScale === 'earth' ? (
                <div>
                  <h3 className="font-sans text-2xl font-semibold text-[#F5F2EB] mb-2">
                    {t.earthH3Pre}
                    <span className="text-[#FFD074]">{t.earthH3Gold}</span>
                    {t.earthH3Post}
                  </h3>
                  <p className="text-sm text-[#A6B0C3] mb-6 leading-relaxed">
                    {t.earthBodyPre} <strong className="text-[#F5F2EB]">{t.earthBody1}</strong>
                    {t.earthBodyMid} <strong className="text-[#FFD074]">{t.earthBody2}</strong>.
                  </p>

                  <div className="p-5 rounded-2xl bg-[#06080D]/80 border border-[#F5A623]/25 relative">
                    <div className="flex items-center justify-between text-xs font-mono-tech text-[#FFD074] mb-3">
                      <span>{t.earthBoxLabel}</span>
                      <span>100%</span>
                    </div>
                    <div className="h-24 rounded-xl bg-gradient-to-br from-[#F5A623]/25 via-[#F5A623]/12 to-[#FFD074]/5 border border-[#F5A623]/35 relative flex items-end p-3">
                      <div className="flex items-center gap-3">
                        <div className="w-3.5 h-3.5 rounded-sm bg-[#38BDF8] shadow-[0_0_16px_#38BDF8] shrink-0" />
                        <div className="text-xs">
                          <span className="font-mono-tech text-[#38BDF8] font-semibold">{t.dotTitle}</span>
                          <span className="block text-[#A6B0C3] text-[11px]">{t.dotSub}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-[#8B97AD] mt-3">{t.saharaNote}</p>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="font-sans text-2xl font-semibold text-[#F5F2EB] mb-2">
                    {t.sunH3Pre}
                    <span className="text-[#FFD074]">{t.sunH3Gold}</span>
                    {t.sunH3Post}
                  </h3>
                  <p className="text-sm text-[#A6B0C3] mb-6 leading-relaxed">{t.sunBody}</p>

                  <div className="p-5 rounded-2xl bg-[#06080D]/80 border border-[#38BDF8]/25 space-y-3">
                    <div className="flex justify-between text-xs font-mono-tech">
                      <span className="text-[#A6B0C3]">{t.k0}</span>
                      <span className="text-[#F5F2EB]">2 × 10¹³ Watt</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono-tech">
                      <span className="text-[#A6B0C3]">{t.k1}</span>
                      <span className="text-[#38BDF8]">1.7 × 10¹⁷ Watt</span>
                    </div>
                    <div className="flex justify-between text-xs font-mono-tech">
                      <span className="text-[#FFD074]">{t.k2}</span>
                      <span className="text-[#FFD074]">3.8 × 10²⁶ Watt</span>
                    </div>
                    <p className="text-xs text-[#A6B0C3] pt-2 border-t border-white/8">{t.sunFoot}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <div className="font-mono-tech text-xs uppercase tracking-widest text-[#34D399] flex items-center gap-1.5 mb-1">
                  <Atom className="w-3.5 h-3.5" /> {t.labKicker}
                </div>
                <h3 className="font-sans text-xl font-semibold text-[#F5F2EB]">{t.labTitle}</h3>
              </div>
              <div className="flex items-center gap-1.5 bg-[#06080D]/80 p-1 rounded-full border border-white/10">
                <button
                  onClick={() => setMode('linear')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    mode === 'linear' ? 'bg-[#FB7185]/20 text-[#FB7185] border border-[#FB7185]/40' : 'text-[#8B97AD]'
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" /> {t.btnLinear}
                </button>
                <button
                  onClick={() => setMode('circular')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    mode === 'circular' ? 'bg-[#34D399]/20 text-[#34D399] border border-[#34D399]/40' : 'text-[#8B97AD]'
                  }`}
                >
                  <Recycle className="w-3.5 h-3.5" /> {t.btnCircular}
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#06080D]/85 border border-white/8 overflow-hidden h-56 sm:h-64 relative">
              <canvas ref={atomCanvasRef} className="w-full h-full block" />
            </div>

            <p className="text-xs sm:text-sm text-[#A6B0C3] mt-4 leading-relaxed">
              {mode === 'circular' ? (
                <>
                  <strong className="text-[#34D399]">{t.noteCircularStrong}</strong> {t.noteCircularBody}
                </>
              ) : (
                <>
                  <strong className="text-[#FB7185]">{t.noteLinearStrong}</strong> {t.noteLinearBody}
                </>
              )}
            </p>
          </div>

          <div className="lg:col-span-5 glass-panel rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="font-mono-tech text-xs uppercase tracking-widest text-[#FFD074] flex items-center gap-1.5 mb-2">
                <Sparkles className="w-3.5 h-3.5" /> {t.subKicker}
              </div>
              <h3 className="font-sans text-xl font-semibold text-[#F5F2EB] mb-4">{t.subTitle}</h3>

              <div className="space-y-3">
                {t.substitutions.map((sub) => (
                  <div key={sub.scarce} className="p-3.5 rounded-2xl bg-[#06080D]/70 border border-white/8">
                    <div className="text-xs text-[#FB7185] line-through opacity-85">{sub.scarce}</div>
                    <div className="text-sm font-medium text-[#F5F2EB] mt-0.5">{sub.replacement}</div>
                    <div className="text-[11px] font-mono-tech text-[#34D399] mt-1">{sub.status}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
