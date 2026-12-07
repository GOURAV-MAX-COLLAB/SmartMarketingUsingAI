import { Users, TrendingUp, MapPin, ShoppingBag, Coffee, Briefcase, Heart, GraduationCap, Home } from 'lucide-react'

interface Segment {
  id: number
  name: string
  size: string
  pct: number
  description: string
  traits: string[]
  icon: React.ReactNode
  color: string
  bg: string
  border: string
  recommendation: string
}

const SEGMENTS: Segment[] = [
  {
    id: 1, name: 'Loyal Regulars', size: '2,480', pct: 32,
    description: 'High-frequency buyers who visit 3+ times per month. They have strong brand affinity and respond best to exclusive deals and loyalty rewards.',
    traits: ['High spend', 'Repeat buyers', 'Word-of-mouth advocates', 'Low price sensitivity'],
    icon: <Heart size={20} className="text-rose-400" />,
    color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/25',
    recommendation: 'Launch a loyalty rewards programme. Offer "bring a friend" incentives to amplify their word-of-mouth reach.',
  },
  {
    id: 2, name: 'Young Professionals', size: '1,920', pct: 25,
    description: 'Ages 25–35, tech-savvy, frequently discover businesses via Instagram and Google. Value convenience and premium experiences.',
    traits: ['Mobile-first', 'Instagram users', 'Quality-focused', 'Time-conscious'],
    icon: <Briefcase size={20} className="text-cyan-400" />,
    color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/25',
    recommendation: 'Focus on Instagram Reels and Stories. Highlight speed, quality, and premium features. Use click-to-order links.',
  },
  {
    id: 3, name: 'Local Families', size: '1,540', pct: 20,
    description: 'Parents with children, primarily active on Facebook and WhatsApp. Value value-for-money, family-friendly offerings, and trust.',
    traits: ['Value-conscious', 'Facebook active', 'Group buyers', 'Community-minded'],
    icon: <Home size={20} className="text-emerald-400" />,
    color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/25',
    recommendation: 'Bundle offers and family-size deals perform best. Run Facebook community posts and WhatsApp broadcast updates.',
  },
  {
    id: 4, name: 'Students', size: '1,160', pct: 15,
    description: 'Ages 18–24, budget-sensitive but highly shareable on social media. They drive viral content and love flash deals.',
    traits: ['Price-sensitive', 'High social sharing', 'Flash-sale driven', 'Trend followers'],
    icon: <GraduationCap size={20} className="text-yellow-400" />,
    color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'border-yellow-500/25',
    recommendation: 'Run flash sales and student discount campaigns. Encourage UGC (user-generated content) with prize incentives.',
  },
  {
    id: 5, name: 'Occasional Visitors', size: '616', pct: 8,
    description: 'Visit 1–2 times per month, often attracted by promotions or events. High potential for conversion to loyal customers.',
    traits: ['Promo-driven', 'Event-oriented', 'Undecided loyalty', 'Needs re-engagement'],
    icon: <Coffee size={20} className="text-orange-400" />,
    color: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/25',
    recommendation: 'Target with re-engagement campaigns. Offer a compelling "come back" discount to convert them to regulars.',
  },
]

function DonutChart({ segments }: { segments: Segment[] }) {
  const r = 56
  const cx = 70
  const cy = 70
  const circ = 2 * Math.PI * r
  const COLORS = ['#f43f5e', '#06b6d4', '#10b981', '#facc15', '#f97316']
  let offset = -0.25
  return (
    <svg viewBox="0 0 140 140" className="w-36 h-36">
      {segments.map((s, i) => {
        const pct = s.pct / 100
        const dash = pct * circ
        const gap = circ - dash
        const angle = offset * 360
        offset += pct
        return (
          <circle
            key={i}
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={COLORS[i]}
            strokeWidth="18"
            strokeDasharray={`${dash} ${gap}`}
            transform={`rotate(${angle} ${cx} ${cy})`}
            style={{ opacity: 0.85 }}
          />
        )
      })}
      <text x={cx} y={cy - 6} textAnchor="middle" className="fill-white" fontSize="14" fontWeight="800">
        7,716
      </text>
      <text x={cx} y={cy + 10} textAnchor="middle" fill="#64748b" fontSize="8">
        customers
      </text>
    </svg>
  )
}

export default function CustomerSegments() {
  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 slide-up">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 flex items-center justify-center">
          <Users size={22} className="text-emerald-400" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-white">Customer Segments</h1>
          <p className="text-slate-500 text-sm">AI-identified customer groups to guide your marketing.</p>
        </div>
      </div>

      {/* Overview */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6 flex flex-col md:flex-row items-center gap-8 slide-up-d1">
        <DonutChart segments={SEGMENTS} />
        <div className="flex-1">
          <h2 className="text-lg font-bold text-white mb-4">Segment Overview</h2>
          <div className="space-y-3">
            {SEGMENTS.map((s) => (
              <div key={s.id} className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full ${s.bg.replace('/10', '/80')}`} style={{ background: ['#f43f5e','#06b6d4','#10b981','#facc15','#f97316'][s.id - 1] }} />
                <div className="flex-1 text-sm text-slate-300">{s.name}</div>
                <div className="text-sm text-slate-400 w-16 text-right">{s.size}</div>
                <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${s.pct}%`, background: ['#f43f5e','#06b6d4','#10b981','#facc15','#f97316'][s.id - 1] }} />
                </div>
                <div className="text-xs text-slate-500 w-8 text-right">{s.pct}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Segment cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 slide-up-d2">
        {SEGMENTS.map((s) => (
          <div key={s.id} className={`bg-slate-900 border ${s.border} rounded-2xl p-5 hover:scale-[1.01] transition-all`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center`}>{s.icon}</div>
                <div>
                  <div className="font-bold text-white text-sm">{s.name}</div>
                  <div className={`text-xs font-semibold ${s.color}`}>{s.size} customers · {s.pct}%</div>
                </div>
              </div>
              <TrendingUp size={16} className={s.color} />
            </div>
            <p className="text-slate-400 text-xs leading-relaxed mb-3">{s.description}</p>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {s.traits.map(t => (
                <span key={t} className={`text-[11px] px-2 py-0.5 rounded-full ${s.bg} ${s.color} border ${s.border}`}>{t}</span>
              ))}
            </div>
            <div className="bg-slate-800/50 rounded-xl p-3">
              <div className="flex items-center gap-1.5 mb-1">
                <ShoppingBag size={12} className={s.color} />
                <span className={`text-[11px] font-semibold ${s.color}`}>AI Recommendation</span>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">{s.recommendation}</p>
            </div>
          </div>
        ))}

        {/* Map card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={16} className="text-teal-400" />
            <span className="font-bold text-white text-sm">Top Locations</span>
          </div>
          <div className="space-y-3">
            {[
              { city: 'City Centre', pct: 44 },
              { city: 'Suburbs (North)', pct: 28 },
              { city: 'Suburbs (South)', pct: 18 },
              { city: 'Online / Remote', pct: 10 },
            ].map(l => (
              <div key={l.city} className="flex items-center gap-3">
                <div className="text-xs text-slate-400 w-32">{l.city}</div>
                <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all" style={{ width: `${l.pct}%` }} />
                </div>
                <div className="text-xs text-teal-400 w-8 text-right">{l.pct}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
