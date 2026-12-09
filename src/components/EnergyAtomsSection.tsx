import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Recycle, Trash2, ArrowRight } from 'lucide-react'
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
    const atoms = Array.from({ length: 68 }, (_, i) => ({
      angle: (i / 68) * Math.PI * 2,
      radiusOffset: (Math.random() - 0.5) * 32,
      speed: 0.008 + Math.random() * 0.011,
      x: Math.random() * 400,
      y: Math.random() * 200,
      color: colors[i % colors.length],
      size: 2.2 + Math.random() * 2,
      phase: Math.random() * Math.PI * 2,
    }))

    let tick = 0
    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)

      if (mode === 'circular') {
        const cx = w / 2
        const cy = h / 2
        const rx = Math.min(w * 0.36, 165)
        const ry = Math.min(h * 0.33, 75)

        ctx.beginPath()
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2)
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.24)'
        ctx.lineWidth = 1.6
        ctx.stroke()

        const beamGrad = ctx.createLinearGradient(cx, 0, cx, cy)
        beamGrad.addColorStop(0, 'rgba(255, 208, 116, 0.42)')
        beamGrad.addColorStop(1, 'rgba(255, 208, 116, 0)')
        ctx.fillStyle = beamGrad
        ctx.beginPath()
        ctx.moveTo(cx - 20, 0)
        ctx.lineTo(cx + 20, 0)
        ctx.lineTo(cx + 68, cy)
        ctx.lineTo(cx - 68, cy)
        ctx.closePath()
        ctx.fill()

        for (const a of atoms) {
          a.angle += a.speed
          const tx = cx + Math.cos(a.angle) * (rx + a.radiusOffset * 0.45)
          const ty = cy + Math.sin(a.angle) * (ry + a.radiusOffset * 0.35)
          a.x += (tx - a.x) * 0.08
          a.y += (ty - a.y) * 0.08

          ctx.beginPath()
          ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2)
          ctx.fillStyle = a.color
          ctx.fill()
        }

        ctx.fillStyle = '#FFD074'
        ctx.font = '600 10px "JetBrains Mono", monospace'
        ctx.textAlign = 'center'
        ctx.fillText(t.canvasTop, cx, 20)

        ctx.fillStyle = '#94A3B8'
        ctx.font = '500 10px "JetBrains Mono", monospace'
        ctx.fillText(t.canvasCircular, cx, h - 14)
      } else {
        for (let i = 0; i < atoms.length; i++) {
          const a = atoms[i]
          const progress = (tick * 0.005 + i / atoms.length) % 1
          const tx = 24 + progress * (w - 56)
          const spread = progress > 0.65 ? (progress - 0.65) * 180 : 12
          const ty =
            progress > 0.65
              ? h * 0.54 + Math.sin(a.phase * 3) * Math.min(spread, h * 0.32)
              : h * 0.5 + Math.sin(a.phase + tick * 0.04) * 14

          a.x += (tx - a.x) * 0.14
          a.y += (ty - a.y) * 0.14

          ctx.beginPath()
          ctx.arc(a.x, a.y, a.size, 0, Math.PI * 2)
          ctx.fillStyle = progress > 0.7 ? 'rgba(148, 163, 184, 0.5)' : a.color
          ctx.fill()
        }

        ctx.fillStyle = '#FB7185'
        ctx.font = '600 10px "JetBrains Mono", monospace'
        ctx.textAlign = 'center'
        ctx.fillText(t.canvasLinear, w / 2, h - 14)
      }

      tick++
      animId = requestAnimationFrame(draw)
    }

    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [mode, t.canvasTop, t.canvasCircular, t.canvasLinear])

  return (
    <section id="energie" className="relative py-24 sm:py-32 px-4 sm:px-6 border-t border-white/6">
      <div className="max-w-6xl mx-auto">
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

        {/* Clean 2-Column Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {/* Left: Solar Art + Solar Scale Overlay */}
          <div className="lg:col-span-6 relative rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between min-h-[380px]">
            <img src="./images/solar-atoms.jpg" alt={t.imgAlt} className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06080D]/95 via-[#06080D]/35 to-[#06080D]/40" />

            <div className="relative z-10 p-5 flex justify-end">
              <div className="inline-flex rounded-full bg-[#06080D]/75 backdrop-blur-md p-1 border border-white/15 text-[11px] font-mono-tech">
                <button
                  onClick={() => setSolarScale('earth')}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    solarScale === 'earth' ? 'bg-[#F5A623] text-[#06080D] font-semibold' : 'text-[#C7D0E0]'
                  }`}
                >
                  {t.tabEarth}
                </button>
                <button
                  onClick={() => setSolarScale('sun')}
                  className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                    solarScale === 'sun' ? 'bg-[#F5A623] text-[#06080D] font-semibold' : 'text-[#C7D0E0]'
                  }`}
                >
                  {t.tabSun}
                </button>
              </div>
            </div>

            <div className="relative z-10 p-6 sm:p-7">
              <div className="text-4xl sm:text-5xl font-mono-tech font-bold text-[#FFD074] mb-2">
                {solarScale === 'earth' ? t.earthStat : t.sunStat}
              </div>
              <p className="text-sm text-[#E2E8F0] leading-relaxed max-w-md">
                {solarScale === 'earth' ? t.earthSub : t.sunSub}
              </p>
            </div>
          </div>

          {/* Right: Interactive Atom Conservation Canvas */}
          <div className="lg:col-span-6 glass-panel rounded-3xl p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="inline-flex items-center gap-1.5 bg-[#06080D]/80 p-1 rounded-full border border-white/10">
                <button
                  onClick={() => setMode('linear')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    mode === 'linear' ? 'bg-[#FB7185]/20 text-[#FB7185]' : 'text-[#8B97AD]'
                  }`}
                >
                  <Trash2 className="w-3.5 h-3.5" /> {t.btnLinear}
                </button>
                <button
                  onClick={() => setMode('circular')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    mode === 'circular' ? 'bg-[#34D399]/20 text-[#34D399]' : 'text-[#8B97AD]'
                  }`}
                >
                  <Recycle className="w-3.5 h-3.5" /> {t.btnCircular}
                </button>
              </div>
            </div>

            <div className="rounded-2xl bg-[#06080D]/85 border border-white/8 overflow-hidden flex-1 min-h-[240px]">
              <canvas ref={atomCanvasRef} className="w-full h-full block" />
            </div>
          </div>
        </div>

        {/* Minimal 3-Chip Substitution Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {t.subs.map((s) => (
            <div
              key={s.from}
              className="px-5 py-3.5 rounded-2xl bg-white/[0.02] border border-white/8 flex items-center justify-between gap-3 text-xs sm:text-sm"
            >
              <span className="text-[#FB7185] line-through opacity-80">{s.from}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#7D89A0] shrink-0" />
              <span className="text-[#34D399] font-medium text-right">{s.to}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
