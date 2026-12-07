import { useEffect, useRef, useState } from 'react'
import { Zap, ArrowRight, Sparkles, BarChart3, Users, Megaphone, Tag, Shield, TrendingUp, CheckCircle } from 'lucide-react'

interface Props {
  onGetStarted: () => void
}

const FEATURES = [
  { icon: <Sparkles size={22} className="text-teal-400" />, title: 'AI Content Generation', desc: 'Create engaging social media captions and promotional posts in seconds.' },
  { icon: <Megaphone size={22} className="text-cyan-400" />, title: 'Campaign Planner', desc: 'Plan and schedule multi-channel campaigns tailored to your audience.' },
  { icon: <Users size={22} className="text-emerald-400" />, title: 'Customer Segments', desc: 'Automatically identify and group your most valuable customer types.' },
  { icon: <BarChart3 size={22} className="text-teal-400" />, title: 'Live Analytics', desc: 'Track reach, engagement, and conversions with an intuitive dashboard.' },
  { icon: <Tag size={22} className="text-cyan-400" />, title: 'Smart Offers', desc: 'Get AI-recommended discounts and promotions to maximise revenue.' },
  { icon: <TrendingUp size={22} className="text-emerald-400" />, title: 'AI Improvements', desc: 'Receive actionable suggestions based on your campaign performance.' },
]

const PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: Math.random() * 3 + 1.5,
  dx: `${(Math.random() - 0.5) * 30}px`,
  dy: `${(Math.random() - 0.5) * 30}px`,
  dur: `${Math.random() * 4 + 5}s`,
  delay: `${Math.random() * 4}s`,
}))

export default function Landing({ onGetStarted }: Props) {
  const [typed, setTyped] = useState('')
  const headline = 'Smart Marketing, Zero Agency'
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      setTyped(headline.slice(0, i + 1))
      i++
      if (i >= headline.length) clearInterval(timer)
    }, 55)
    return () => clearInterval(timer)
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = heroRef.current
    if (!el) return
    const { left, top, width, height } = el.getBoundingClientRect()
    const x = (e.clientX - left) / width - 0.5
    const y = (e.clientY - top) / height - 0.5
    el.style.setProperty('--mx', `${x * 25}px`)
    el.style.setProperty('--my', `${y * 25}px`)
  }

  const tilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    e.currentTarget.style.transform = `perspective(900px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) translateZ(12px)`
  }
  const untilt = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)'
  }

  return (
    <div className="min-h-screen bg-slate-950 overflow-x-hidden">
      {/* ── Hero ── */}
      <section
        className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg"
        onMouseMove={handleMouseMove}
      >
        {/* Background orbs */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[120px] orb-1 pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-cyan-500/10 blur-[100px] orb-2 pointer-events-none" />
        <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] rounded-full bg-emerald-500/8 blur-[80px] pointer-events-none" />

        {/* Particles */}
        {PARTICLES.map((p, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-teal-400/30 particle pointer-events-none"
            style={{
              left: p.left, top: p.top,
              width: p.size, height: p.size,
              '--dx': p.dx, '--dy': p.dy,
              '--dur': p.dur,
              animationDelay: p.delay,
            } as React.CSSProperties}
          />
        ))}

        {/* 3D cube */}
        <div className="absolute top-20 right-28 opacity-70 pointer-events-none hidden lg:block">
          <div className="cube-scene">
            <div className="cube">
              {['front','back','right','left','top','bottom'].map(f => (
                <div key={f} className={`cube-face cube-face--${f}`} />
              ))}
            </div>
          </div>
        </div>

        {/* Second smaller cube */}
        <div className="absolute bottom-32 left-24 opacity-40 pointer-events-none hidden lg:block" style={{ transform: 'scale(0.6)' }}>
          <div className="cube-scene">
            <div className="cube" style={{ animationDuration: '12s', animationDirection: 'reverse' }}>
              {['front','back','right','left','top','bottom'].map(f => (
                <div key={f} className={`cube-face cube-face--${f}`} style={{ borderColor: 'rgba(6,182,212,0.4)' }} />
              ))}
            </div>
          </div>
        </div>

        {/* Floating metric cards */}
        <div className="absolute top-24 left-16 float-b hidden xl:block" ref={heroRef}>
          <div className="bg-slate-900/80 backdrop-blur-md border border-teal-500/25 rounded-2xl p-4 w-48 shadow-2xl">
            <div className="text-[11px] text-slate-400 mb-1">Total Reach</div>
            <div className="text-2xl font-bold gradient-text">48.2K</div>
            <div className="text-[11px] text-emerald-400 mt-1 flex items-center gap-1">
              <TrendingUp size={10} /> +12.4% this week
            </div>
          </div>
        </div>

        <div className="absolute bottom-32 right-20 float-a hidden xl:block">
          <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-500/25 rounded-2xl p-4 w-52 shadow-2xl">
            <div className="text-[11px] text-slate-400 mb-1">Campaign ROI</div>
            <div className="text-2xl font-bold text-cyan-300">3.8×</div>
            <div className="flex gap-1 mt-2">
              {[60, 80, 55, 90, 75, 95].map((h, i) => (
                <div key={i} className="flex-1 rounded-sm bg-cyan-500/40" style={{ height: h * 0.3 }} />
              ))}
            </div>
          </div>
        </div>

        <div className="absolute top-1/2 right-10 -translate-y-1/2 float-c hidden xl:block">
          <div className="bg-slate-900/80 backdrop-blur-md border border-emerald-500/25 rounded-2xl p-4 w-44 shadow-2xl">
            <div className="text-[11px] text-slate-400 mb-2">AI Score</div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center">
                <Sparkles size={14} className="text-emerald-400" />
              </div>
              <span className="text-lg font-bold text-emerald-300">94/100</span>
            </div>
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/30 rounded-full px-4 py-1.5 text-sm text-teal-300 mb-8 slide-up">
            <Sparkles size={14} />
            AI-Powered Marketing for Small Businesses
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 slide-up-d1">
            <span className="cursor">{typed}</span>
            <br />
            <span className="gradient-text">Powered by AI</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed slide-up-d2">
            MarketMate AI gives small businesses the same marketing firepower as big agencies —
            at a fraction of the cost. Create content, plan campaigns, and grow your audience automatically.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center slide-up-d3">
            <button
              onClick={onGetStarted}
              className="group flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-bold px-8 py-4 rounded-xl text-base glow-teal hover:scale-105 transition-all duration-200"
            >
              Get Started Free
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="flex items-center justify-center gap-2 border border-slate-700 text-slate-300 font-semibold px-8 py-4 rounded-xl text-base hover:border-teal-500/50 hover:text-white transition-all duration-200">
              <BarChart3 size={18} />
              See Demo
            </button>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-6 mt-12 slide-up-d4">
            {['No credit card needed', 'Setup in 2 minutes', 'Cancel anytime'].map(t => (
              <div key={t} className="flex items-center gap-2 text-sm text-slate-500">
                <CheckCircle size={14} className="text-teal-500" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="text-sm text-teal-400 font-semibold uppercase tracking-widest mb-3">Everything You Need</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              All-in-one marketing <span className="gradient-text">intelligence</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              From content creation to customer insights — built for business owners who want results, not complexity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <div
                key={i}
                className="tilt-card bg-slate-900 border border-slate-800 rounded-2xl p-6 cursor-default"
                style={{ transitionDuration: '0.15s' }}
                onMouseMove={tilt}
                onMouseLeave={untilt}
              >
                <div className="w-11 h-11 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h3 className="font-bold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-20 px-6 border-t border-slate-800">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { val: '10K+', label: 'Businesses' },
            { val: '2.4M', label: 'Posts Generated' },
            { val: '89%',  label: 'Avg. Engagement Lift' },
            { val: '3.8×', label: 'Average ROI' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-4xl font-black gradient-text mb-2">{s.val}</div>
              <div className="text-slate-500 text-sm">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-slate-900 to-slate-900/50 border border-teal-500/20 rounded-3xl p-12 glow-teal">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center mx-auto mb-6">
            <Zap size={28} className="text-white" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4">Ready to grow?</h2>
          <p className="text-slate-400 text-lg mb-8">
            Join thousands of small businesses using MarketMate AI to market smarter every day.
          </p>
          <button
            onClick={onGetStarted}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-bold px-10 py-4 rounded-xl text-lg hover:scale-105 transition-all duration-200 glow-teal"
          >
            Launch Your Dashboard <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-6 text-center text-slate-600 text-sm">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Zap size={14} className="text-teal-500" />
          <span className="text-slate-400 font-medium">MarketMate AI</span>
        </div>
        <p>Smart Marketing Assistant for Small Businesses · &copy; 2026</p>
      </footer>
    </div>
  )
}
