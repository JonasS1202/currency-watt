import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, Play, RotateCcw, Sparkles, Compass } from 'lucide-react'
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

    const particles = Array.from({ length: 48 }, () => ({
      x: Math.random() * canvas.offsetWidth,
      y: Math.random() * canvas.offsetHeight,
      r: Math.random() * 2 + 0.7,
      vx: (Math.random() - 0.35) * 0.3,
      vy: -(Math.random() * 0.35 + 0.1),
      a: Math.random() * 0.55 + 0.15,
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
    const timer = setTimeout(() => setStep((s) => s + 1), 130)
    return () => clearTimeout(timer)
  }, [running, step])

  const linearMeters = step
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
      {/* Background Nano Banana 3 Hero Visual */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src="./images/hero-abundance.jpg"
          alt={t.imgAlt}
          initial={{ scale: 1.08, opacity: 0.4 }}
          animate={{ scale: 1.0, opacity: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#06080D]/92 via-[#06080D]/62 to-[#06080D]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06080D] via-transparent to-[#06080D]/45" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />
      </div>

      {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 pb-12 lg:pt-36 flex-1 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F5A623]/12 border border-[#F5A623]/30 text-[#FFD074] text-xs font-mono-tech tracking-wider uppercase mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.badge}</span>
          </div>

          <p className="text-sm sm:text-base text-[#D4DCEB] font-light tracking-wide mb-4 max-w-2xl leading-relaxed">
            {t.hookPre} <em className="text-[#FFD074] not-italic">{t.hookQuote}</em>
            <br className="hidden sm:inline" /> {t.hookPost}
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-[5.25rem] leading-[0.96] tracking-tight text-[#F5F2EB] mb-6">
            {t.h1Line1}
            <br />
            <span className="text-gradient-solar italic">{t.h1Line2}</span>
          </h1>

          <p className="text-base sm:text-lg text-[#C7D0E0] max-w-2xl leading-relaxed mb-8">
            {t.leadPre} <strong className="text-[#F5F2EB] font-medium">{t.leadStrong}</strong> {t.leadPost}
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#denkfehler"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#F5A623] hover:bg-[#FFD074] text-[#06080D] font-semibold text-sm transition-all shadow-[0_0_32px_rgba(245,166,35,0.45)] hover:shadow-[0_0_44px_rgba(255,208,116,0.65)]"
            >
              <span>{t.ctaPrimary}</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#skeptiker"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full glass-panel hover:border-[#F5A623]/45 text-[#F5F2EB] text-sm font-medium transition-all"
            >
              <Compass className="w-4 h-4 text-[#FFD074]" />
              <span>{t.ctaSecondary}</span>
            </a>
          </div>
        </motion.div>

        {/* Interactive Intuition-Breaker Widget */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-12 lg:mt-16 max-w-4xl glass-panel rounded-2xl p-5 sm:p-6 solar-glow"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
            <div>
              <div className="text-[11px] font-mono-tech uppercase tracking-[0.18em] text-[#FFD074] mb-1">
                {t.expTag}
              </div>
              <h2 className="font-sans text-base sm:text-lg font-semibold text-[#F5F2EB]">
                {t.expTitle}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => {
                  if (step >= 30) setStep(0)
                  setRunning(true)
                }}
                disabled={running}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5A623]/20 hover:bg-[#F5A623]/30 border border-[#F5A623]/50 text-[#FFD074] text-xs font-mono-tech uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                {step === 0 ? t.btnStart : step < 30 ? `${t.btnStep} ${step}/30` : t.btnReplay}
              </button>
              {step > 0 && (
                <button
                  onClick={() => {
                    setRunning(false)
                    setStep(0)
                  }}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-[#A6B0C3] transition-colors cursor-pointer"
                  aria-label={t.resetAria}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#06080D]/65 border border-white/8 p-4">
              <div className="flex items-center justify-between text-xs text-[#A6B0C3] mb-2">
                <span>{t.linearTitle}</span>
                <span className="font-mono-tech text-[#F5F2EB]">
                  {t.btnStep} {step}
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-mono-tech font-semibold text-[#F5F2EB] mb-2">
                {linearMeters} {t.linearUnit}
              </div>
              <div className="h-2 rounded-full bg-white/8 overflow-hidden">
                <div
                  className="h-full bg-[#94A3B8] transition-all duration-150"
                  style={{ width: `${(step / 30) * 100}%` }}
                />
              </div>
              <p className="text-xs text-[#8B97AD] mt-2">{t.linearNote}</p>
            </div>

            <div className="rounded-xl bg-[#F5A623]/8 border border-[#F5A623]/30 p-4">
              <div className="flex items-center justify-between text-xs text-[#FFD074] mb-2">
                <span>{t.expLabel}</span>
                <span className="font-mono-tech">
                  {step >= 26 ? `${formatNum(earthCircumferences, lang, 1)}${t.earthSuffix}` : `2^${step}`}
                </span>
              </div>
              <div className="text-2xl sm:text-3xl font-mono-tech font-semibold text-[#FFD074] mb-2">
                {formatExp(expMeters)}
              </div>
              <div className="h-2 rounded-full bg-white/8 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#F5A623] via-[#FFD074] to-[#38BDF8] transition-all duration-150"
                  style={{ width: `${step === 0 ? 0 : Math.min(100, Math.pow(step / 30, 3) * 100 + 3)}%` }}
                />
              </div>
              <p className="text-xs text-[#D6C39A] mt-2">
                {step < 15 ? t.expMsgEarly : step < 26 ? t.expMsgMid : t.expMsgDone}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
