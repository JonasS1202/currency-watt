import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Play, RotateCcw } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { COPY, formatNum } from '../i18n/translations'

export function HeroSection() {
  const { lang } = useLang()
  const t = COPY.hero[lang]

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [step, setStep] = useState(0)
  const [running, setRunning] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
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

    const particles = Array.from({ length: 36 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.35) * 0.25,
      vy: -(Math.random() * 0.3 + 0.08),
      a: Math.random() * 0.45 + 0.15,
    }))

    const draw = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.y < -10) {
          p.y = h + 10
          p.x = Math.random() * w
        }
        if (p.x > w + 10) p.x = -10
        if (p.x < -10) p.x = w + 10

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 208, 116, ${p.a})`
        ctx.fill()
      }
      animId = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  useEffect(() => {
    if (!running) return
    if (step >= 30) {
      setRunning(false)
      return
    }
    const timer = setTimeout(() => setStep((s) => s + 1), 115)
    return () => clearTimeout(timer)
  }, [running, step])

  const expMeters = step === 0 ? 0 : Math.pow(2, step)
  const earthCircumferences = expMeters / 40_075_000

  const formatExp = (m: number) => {
    if (m === 0) return '0 m'
    if (m < 1000) return `${formatNum(m, lang)} m`
    if (m < 1_000_000) return `${formatNum(m / 1000, lang, 1)} km`
    return `${formatNum(Math.round(m / 1000), lang)} km`
  }

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between overflow-hidden">
      <div className="absolute inset-0 z-0">
        <motion.img
          src="./images/hero-abundance.jpg"
          alt={t.imgAlt}
          initial={{ scale: 1.06, opacity: 0.45 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06080D]/90 via-[#06080D]/55 to-[#06080D]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06080D] via-transparent to-[#06080D]/40" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-6 pt-28 pb-10 lg:pt-36 flex-1 flex flex-col justify-between gap-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl my-auto"
        >
          <p className="font-mono-tech text-[11px] sm:text-xs uppercase tracking-[0.2em] text-[#FFD074] mb-5">
            {t.eyebrow}
          </p>

          <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.95] tracking-tight text-[#F5F2EB] mb-6">
            {t.h1Line1}
            <br />
            <span className="text-gradient-solar italic">{t.h1Line2}</span>
          </h1>

          <p className="text-lg sm:text-xl text-[#D4DCEB] max-w-xl leading-relaxed font-light mb-8">
            {t.lead}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#denkfehler"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F5A623] hover:bg-[#FFD074] text-[#06080D] font-semibold text-sm transition-all shadow-[0_0_32px_rgba(245,166,35,0.4)]"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#skeptiker"
              className="inline-flex items-center px-5 py-3.5 rounded-full bg-white/8 hover:bg-white/14 backdrop-blur-md border border-white/15 text-[#F5F2EB] text-sm font-medium transition-all"
            >
              {t.ctaSecondary}
            </a>
          </div>
        </motion.div>

        {/* Sleek, compact 30-Steps Experiment Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3 }}
          className="glass-panel rounded-2xl p-4 sm:p-5 max-w-4xl"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#FFD074]">
              {t.expTag}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  if (step >= 30) setStep(0)
                  setRunning(true)
                }}
                disabled={running}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F5A623] hover:bg-[#FFD074] text-[#06080D] text-xs font-semibold transition-all disabled:opacity-60 cursor-pointer"
              >
                <Play className="w-3 h-3 fill-current" />
                {step === 0 ? t.btnStart : step < 30 ? `${t.btnStep} ${step}/30` : t.btnReplay}
              </button>
              {step > 0 && (
                <button
                  onClick={() => {
                    setRunning(false)
                    setStep(0)
                  }}
                  className="p-1.5 rounded-full bg-white/6 hover:bg-white/12 text-[#A6B0C3] cursor-pointer"
                  aria-label={t.resetAria}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-xs text-[#94A3B8]">{t.linearLabel}</span>
                <span className="font-mono-tech text-xl font-bold text-[#F5F2EB]">
                  {step} {t.linearUnit}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
                <div
                  className="h-full bg-[#94A3B8] transition-all duration-100"
                  style={{ width: `${(step / 30) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-baseline justify-between mb-1.5">
                <span className="text-xs text-[#FFD074]">{t.expLabel}</span>
                <span className="font-mono-tech text-xl font-bold text-[#FFD074]">
                  {step >= 26
                    ? `${formatNum(earthCircumferences, lang, 1)}${t.earthSuffix}`
                    : formatExp(expMeters)}
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-white/8 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#F5A623] via-[#FFD074] to-[#38BDF8] transition-all duration-100"
                  style={{ width: `${step === 0 ? 0 : Math.min(100, Math.pow(step / 30, 3) * 100 + 3)}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
