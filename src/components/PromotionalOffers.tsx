import { useState } from 'react'
import { Tag, Plus, CheckCircle, Sparkles, Clock, Percent, Gift, Zap, Copy, Trash2 } from 'lucide-react'

interface Offer {
  id: number
  title: string
  type: string
  value: string
  audience: string
  expiry: string
  status: 'Active' | 'Draft' | 'Expired'
  code: string
}

const INITIAL_OFFERS: Offer[] = [
  { id: 1, title: 'Summer Flash Sale',   type: 'Percentage Off', value: '20%',   audience: 'All Customers',    expiry: '2026-12-15', status: 'Active', code: 'SUMMER20' },
  { id: 2, title: 'Loyalty Reward',      type: 'Fixed Amount',   value: '$10',   audience: 'Loyal Regulars',   expiry: '2026-12-31', status: 'Active', code: 'LOYAL10' },
  { id: 3, title: 'Student Discount',    type: 'Percentage Off', value: '15%',   audience: 'Students',         expiry: '2026-12-20', status: 'Draft',  code: 'STUDENT15' },
  { id: 4, title: 'Black Friday Deal',   type: 'Percentage Off', value: '30%',   audience: 'All Customers',    expiry: '2026-11-30', status: 'Expired', code: 'BF30' },
]

const AI_RECOMMENDATIONS = [
  {
    title: 'Holiday Bundle Deal',
    type: 'Bundle',
    desc: 'December is your busiest month. Bundle 2–3 products for a 15% saving — drives higher spend per visit.',
    impact: 'Est. +28% revenue',
    audience: 'All Customers',
    icon: <Gift size={18} className="text-rose-400" />,
    color: 'border-rose-500/25 from-rose-500/10 to-rose-500/5',
    badge: 'rose',
  },
  {
    title: 'Refer a Friend Reward',
    type: 'Referral',
    desc: 'Your loyal segment is your best acquisition channel. Give both referrer and new customer a $5 credit.',
    impact: 'Est. +18% new customers',
    audience: 'Loyal Regulars',
    icon: <Zap size={18} className="text-cyan-400" />,
    color: 'border-cyan-500/25 from-cyan-500/10 to-cyan-500/5',
    badge: 'cyan',
  },
  {
    title: 'Re-Engagement Offer',
    type: 'Winback',
    desc: 'You have ~600 occasional visitors. A 25% "we miss you" coupon converts them to repeat buyers at high rates.',
    impact: 'Est. +12% retention',
    audience: 'Occasional Visitors',
    icon: <Sparkles size={18} className="text-emerald-400" />,
    color: 'border-emerald-500/25 from-emerald-500/10 to-emerald-500/5',
    badge: 'emerald',
  },
  {
    title: 'Flash Hour Deal',
    type: 'Time-Limited',
    desc: 'Post a 2-hour flash deal every Thursday at 5 PM to boost end-of-week traffic during your slow period.',
    impact: 'Est. +34% Thursday footfall',
    audience: 'Students & Young Pros',
    icon: <Clock size={18} className="text-yellow-400" />,
    color: 'border-yellow-500/25 from-yellow-500/10 to-yellow-500/5',
    badge: 'yellow',
  },
]

const STATUS_STYLES = {
  Active:  'bg-emerald-500/15 text-emerald-400',
  Draft:   'bg-slate-700 text-slate-400',
  Expired: 'bg-slate-800 text-slate-500',
}

export default function PromotionalOffers() {
  const [offers, setOffers] = useState<Offer[]>(INITIAL_OFFERS)
  const [showForm, setShowForm] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)
  const [form, setForm] = useState({ title: '', type: 'Percentage Off', value: '', audience: '', expiry: '', code: '' })

  const set = (k: keyof typeof form, v: string) => setForm(p => ({ ...p, [k]: v }))

  const addOffer = () => {
    if (!form.title) return
    setOffers(p => [...p, { id: Date.now(), ...form, status: 'Draft' }])
    setForm({ title: '', type: 'Percentage Off', value: '', audience: '', expiry: '', code: '' })
    setShowForm(false)
  }

  const remove = (id: number) => setOffers(p => p.filter(o => o.id !== id))

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code)
    setCopied(code)
    setTimeout(() => setCopied(null), 2000)
  }

  const inputCls = 'w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-all'

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 slide-up">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-orange-500/20 to-teal-500/20 border border-orange-500/30 flex items-center justify-center">
            <Tag size={22} className="text-orange-400" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Promotional Offers</h1>
            <p className="text-slate-500 text-sm">AI-recommended deals and discount management.</p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(v => !v)}
          className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm hover:scale-105 transition-all glow-teal"
        >
          <Plus size={16} /> New Offer
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6 slide-up-d1">
        {[
          { label: 'Active Offers',  val: offers.filter(o => o.status === 'Active').length,  icon: <CheckCircle size={16} className="text-emerald-400" /> },
          { label: 'Total Redeemed', val: '1,248',                                           icon: <Percent size={16} className="text-teal-400" /> },
          { label: 'Revenue Uplift', val: '+22%',                                            icon: <Zap size={16} className="text-cyan-400" /> },
        ].map(s => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center">{s.icon}</div>
            <div>
              <div className="text-2xl font-black text-white">{s.val}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* New offer form */}
      {showForm && (
        <div className="bg-slate-900 border border-teal-500/30 rounded-2xl p-6 mb-6 slide-up glow-teal-sm">
          <h3 className="font-bold text-white mb-4">Create New Offer</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            <div className="col-span-2 md:col-span-1">
              <label className="text-xs text-slate-400 mb-1 block">Offer Title *</label>
              <input className={inputCls} placeholder="e.g. Holiday Deal" value={form.title} onChange={e => set('title', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Type</label>
              <select className={inputCls + ' appearance-none'} value={form.type} onChange={e => set('type', e.target.value)}>
                <option>Percentage Off</option>
                <option>Fixed Amount</option>
                <option>Buy One Get One</option>
                <option>Free Shipping</option>
                <option>Bundle Deal</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Discount Value</label>
              <input className={inputCls} placeholder="e.g. 25% or $10" value={form.value} onChange={e => set('value', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Target Audience</label>
              <input className={inputCls} placeholder="e.g. All Customers" value={form.audience} onChange={e => set('audience', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Expiry Date</label>
              <input className={inputCls} type="date" value={form.expiry} onChange={e => set('expiry', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Promo Code</label>
              <input className={inputCls} placeholder="e.g. SAVE25" value={form.code} onChange={e => set('code', e.target.value.toUpperCase())} />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={addOffer} className="flex items-center gap-2 bg-teal-500 text-slate-950 font-bold px-5 py-2 rounded-xl text-sm">
              <CheckCircle size={14} /> Create Offer
            </button>
            <button onClick={() => setShowForm(false)} className="px-5 py-2 rounded-xl text-sm text-slate-400 border border-slate-700">Cancel</button>
          </div>
        </div>
      )}

      {/* Active offers */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden mb-6 slide-up-d2">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-2">
          <Tag size={16} className="text-orange-400" />
          <span className="font-bold text-white">Your Offers</span>
        </div>
        <div className="divide-y divide-slate-800/50">
          {offers.map(o => (
            <div key={o.id} className="px-6 py-4 flex items-center gap-4 hover:bg-slate-800/20 transition-colors group">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span className="font-semibold text-white text-sm">{o.title}</span>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${STATUS_STYLES[o.status]}`}>{o.status}</span>
                </div>
                <div className="text-xs text-slate-500 flex flex-wrap gap-3">
                  <span>{o.type}</span>
                  {o.audience && <span>{o.audience}</span>}
                  {o.expiry && <span className="flex items-center gap-1"><Clock size={9} /> Expires {o.expiry}</span>}
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-black gradient-text">{o.value}</div>
                <div className="text-xs text-slate-500">discount</div>
              </div>
              {o.code && (
                <button
                  onClick={() => copyCode(o.code)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-bold transition-all ${
                    copied === o.code
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                      : 'bg-slate-800 border-slate-700 text-teal-400 hover:border-teal-500/50'
                  }`}
                >
                  {copied === o.code ? <CheckCircle size={10} /> : <Copy size={10} />}
                  {o.code}
                </button>
              )}
              <button onClick={() => remove(o.id)} className="opacity-0 group-hover:opacity-100 p-2 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-all">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* AI recommendations */}
      <div className="slide-up-d3">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={16} className="text-teal-400" />
          <span className="font-bold text-white text-sm">AI-Recommended Promotions</span>
          <span className="text-xs bg-teal-500/15 text-teal-400 px-2 py-0.5 rounded-full border border-teal-500/30">Based on your data</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {AI_RECOMMENDATIONS.map((r, i) => (
            <div key={i} className={`bg-gradient-to-br ${r.color} border rounded-2xl p-5 hover:scale-[1.01] transition-all`}>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900/50 flex items-center justify-center shrink-0">{r.icon}</div>
                <div>
                  <div className="font-bold text-white text-sm">{r.title}</div>
                  <div className="text-xs text-slate-500">{r.type} · {r.audience}</div>
                </div>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed mb-3">{r.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">{r.impact}</span>
                <button className="text-xs text-teal-400 font-semibold hover:text-teal-300 transition-colors">
                  Use this offer →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
