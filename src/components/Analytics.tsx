import { useEffect, useState } from 'react'
import { BarChart3, TrendingUp, Eye, MousePointerClick, ShoppingCart, Sparkles, ArrowUp, ArrowDown } from 'lucide-react'

const WEEKLY = [
  { day: 'Mon', reach: 5200, clicks: 320, conversions: 18 },
  { day: 'Tue', reach: 7800, clicks: 480, conversions: 29 },
  { day: 'Wed', reach: 6400, clicks: 390, conversions: 22 },
  { day: 'Thu', reach: 9100, clicks: 620, conversions: 41 },
  { day: 'Fri', reach: 11200, clicks: 790, conversions: 54 },
  { day: 'Sat', reach: 13400, clicks: 950, conversions: 67 },
  { day: 'Sun', reach: 8600, clicks: 540, conversions: 35 },
]

const MONTHLY = [
  { day: 'Week 1', reach: 28400, clicks: 1820, conversions: 112 },
  { day: 'Week 2', reach: 34200, clicks: 2340, conversions: 158 },
  { day: 'Week 3', reach: 31600, clicks: 2010, conversions: 134 },
  { day: 'Week 4', reach: 48200, clicks: 3280, conversions: 224 },
]

type Metric = 'reach' | 'clicks' | 'conversions'
type Period = 'weekly' | 'monthly'

const PLATFORM_DATA = [
  { name: 'Instagram', reach: 22400, pct: 46, color: 'bg-rose-500' },
  { name: 'Facebook',  reach: 14800, pct: 31, color: 'bg-blue-500' },
  { name: 'WhatsApp',  reach: 7200,  pct: 15, color: 'bg-emerald-500' },
  { name: 'Twitter',   reach: 3800,  pct: 8,  color: 'bg-cyan-400' },
]

const TOP_POSTS = [
  { title: 'Summer Flash Sale Reel', platform: 'Instagram', reach: '12.4K', ctr: '6.2%', up: true },
  { title: 'New Product Reveal Post', platform: 'Facebook', reach: '8.1K',  ctr: '4.8%', up: true },
  { title: 'Customer Testimonial',    platform: 'Instagram', reach: '6.8K',  ctr: '3.9%', up: false },
  { title: 'Weekend Deal Message',    platform: 'WhatsApp',  reach: '5.6K',  ctr: '5.1%', up: true },
]

function BarChartViz({ data, metric }: { data: typeof WEEKLY; metric: Metric }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMounted(true), 100); return () => clearTimeout(t) }, [])
  const max = Math.max(...data.map(d => d[metric]))
  const COLORS: Record<Metric, string> = {
    reach: 'from-teal-500 to-teal-400',
    clicks: 'from-cyan-500 to-cyan-400',
    conversions: 'from-emerald-500 to-emerald-400',
  }
  return (
    <div className="flex items-end gap-2 h-44 pt-4">
      {data.map((d, i) => {
        const h = mounted ? Math.max((d[metric] / max) * 100, 4) : 0
        return (
          <div key={i} className="flex-1 flex flex-col items-center gap-1 group">
            <div className="text-[10px] text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {d[metric].toLocaleString()}
            </div>
            <div className="w-full flex justify-center">
              <div
                className={`w-full rounded-t-md bg-gradient-to-t ${COLORS[metric]} transition-all duration-700 ease-out`}
                style={{ height: `${h * 1.44}px`, transitionDelay: `${i * 60}ms` }}
              />
            </div>
            <div className="text-[10px] text-slate-500">{d.day}</div>
          </div>
        )
      })}
    </div>
  )
}

function LineChart({ data }: { data: typeof WEEKLY }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { const t = setTimeout(() => setMounted(true), 200); return () => clearTimeout(t) }, [])
  const W = 320, H = 100, PAD = 10
  const values = data.map(d => d.reach)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const pts = values.map((v, i) => ({
    x: PAD + (i / (values.length - 1)) * (W - PAD * 2),
    y: PAD + (1 - (v - min) / (max - min)) * (H - PAD * 2),
  }))
  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaD = `${pathD} L ${pts[pts.length - 1].x} ${H} L ${pts[0].x} ${H} Z`
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-24">
      <defs>
        <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#14b8a6" stopOpacity="0" />
        </linearGradient>
        <clipPath id="lineClip">
          <rect x="0" y="0" width={mounted ? W : 0} height={H} style={{ transition: 'width 1.5s ease' }} />
        </clipPath>
      </defs>
      <path d={areaD} fill="url(#lineGrad)" clipPath="url(#lineClip)" />
      <path d={pathD} fill="none" stroke="#14b8a6" strokeWidth="2" strokeLinecap="round" clipPath="url(#lineClip)" />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill="#14b8a6" clipPath="url(#lineClip)" />
      ))}
    </svg>
  )
}

export default function Analytics() {
  const [metric, setMetric] = useState<Metric>('reach')
  const [period, setPeriod] = useState<Period>('weekly')
  const data = period === 'weekly' ? WEEKLY : MONTHLY

  const totalReach = WEEKLY.reduce((s, d) => s + d.reach, 0)
  const totalClicks = WEEKLY.reduce((s, d) => s + d.clicks, 0)
  const totalConversions = WEEKLY.reduce((s, d) => s + d.conversions, 0)

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 slide-up">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 border border-teal-500/30 flex items-center justify-center">
          <BarChart3 size={22} className="text-teal-400" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-white">Analytics Dashboard</h1>
          <p className="text-slate-500 text-sm">Track your marketing performance in real time.</p>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6 slide-up-d1">
        {[
          { label: 'Total Reach',    val: totalReach.toLocaleString(),       change: '+12.4%', up: true,  icon: <Eye size={16} /> },
          { label: 'Total Clicks',   val: totalClicks.toLocaleString(),      change: '+8.7%',  up: true,  icon: <MousePointerClick size={16} /> },
          { label: 'Conversions',    val: totalConversions.toLocaleString(), change: '+15.2%', up: true,  icon: <ShoppingCart size={16} /> },
          { label: 'Avg CTR',        val: `${((totalClicks / totalReach) * 100).toFixed(1)}%`, change: '+0.4pp', up: true, icon: <TrendingUp size={16} /> },
        ].map(k => (
          <div key={k.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
            <div className="flex justify-between items-start mb-3">
              <span className="text-slate-500 text-xs uppercase tracking-wide">{k.label}</span>
              <span className="text-teal-400">{k.icon}</span>
            </div>
            <div className="text-3xl font-black text-white mb-1">{k.val}</div>
            <div className={`text-xs font-semibold flex items-center gap-1 ${k.up ? 'text-emerald-400' : 'text-red-400'}`}>
              {k.up ? <ArrowUp size={10} /> : <ArrowDown size={10} />} {k.change} vs last week
            </div>
          </div>
        ))}
      </div>

      {/* Main chart */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6 slide-up-d2">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <h2 className="font-bold text-white">Performance Over Time</h2>
          <div className="flex gap-2">
            {(['reach','clicks','conversions'] as Metric[]).map(m => (
              <button key={m} onClick={() => setMetric(m)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${metric === m ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40' : 'bg-slate-800 text-slate-400 hover:text-white'}`}>
                {m}
              </button>
            ))}
            <div className="w-px bg-slate-700 mx-1" />
            {(['weekly','monthly'] as Period[]).map(p => (
              <button key={p} onClick={() => setPeriod(p)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all ${period === p ? 'bg-slate-700 text-white' : 'text-slate-500 hover:text-white'}`}>
                {p}
              </button>
            ))}
          </div>
        </div>
        <BarChartViz data={data} metric={metric} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 slide-up-d3">
        {/* Reach by platform */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white mb-4 text-sm">Reach by Platform</h3>
          <div className="space-y-4">
            {PLATFORM_DATA.map(p => (
              <div key={p.name}>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-slate-300">{p.name}</span>
                  <span className="text-slate-400">{p.reach.toLocaleString()} · {p.pct}%</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${p.color} transition-all duration-1000`} style={{ width: `${p.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reach trend */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h3 className="font-bold text-white mb-1 text-sm">Weekly Reach Trend</h3>
          <div className="text-xs text-slate-500 mb-4">Last 7 days</div>
          <LineChart data={WEEKLY} />
          <div className="flex justify-between mt-2">
            {WEEKLY.map(d => (
              <div key={d.day} className="text-[10px] text-slate-600">{d.day}</div>
            ))}
          </div>
        </div>

        {/* Top posts */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:col-span-2">
          <h3 className="font-bold text-white mb-4 text-sm">Top Performing Posts</h3>
          <div className="space-y-3">
            {TOP_POSTS.map((p, i) => (
              <div key={i} className="flex items-center gap-4 py-3 border-b border-slate-800/50 last:border-0">
                <div className="w-6 h-6 rounded-lg bg-slate-800 flex items-center justify-center text-xs text-slate-500 font-bold">{i + 1}</div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{p.title}</div>
                  <div className="text-xs text-slate-500">{p.platform}</div>
                </div>
                <div className="text-sm text-white font-semibold">{p.reach}</div>
                <div className={`text-sm font-bold flex items-center gap-1 ${p.up ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {p.up ? <ArrowUp size={12} /> : <ArrowDown size={12} />} {p.ctr}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI insight */}
      <div className="mt-6 bg-gradient-to-r from-teal-900/40 to-cyan-900/30 border border-teal-500/25 rounded-2xl p-5 flex gap-4 items-start slide-up">
        <Sparkles size={18} className="text-teal-400 shrink-0 mt-0.5" />
        <div>
          <div className="font-semibold text-white text-sm mb-1">AI Improvement Suggestion</div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Your CTR drops significantly on Wednesdays. Try posting earlier (8–10 AM) on those days and
            use more direct calls-to-action. Switching from static images to Reels on Instagram could
            increase your reach by an estimated <span className="text-teal-300 font-semibold">35%</span>.
          </p>
        </div>
      </div>
    </div>
  )
}
