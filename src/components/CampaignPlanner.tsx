import { useState } from 'react'
import { Megaphone, Plus, Calendar, Target, Users, ChevronRight, Trash2, Edit3, CheckCircle, Clock, AlertCircle } from 'lucide-react'

type Status = 'Active' | 'Draft' | 'Scheduled' | 'Ended'

interface Campaign {
  id: number
  name: string
  goal: string
  platform: string
  audience: string
  budget: string
  startDate: string
  status: Status
  reach: string
  ctr: string
}

const INITIAL: Campaign[] = [
  { id: 1, name: 'Summer Flash Sale', goal: 'Drive sales', platform: 'Instagram + Facebook', audience: 'Young Adults', budget: '$200', startDate: '2026-12-01', status: 'Active',    reach: '12.4K', ctr: '4.2%' },
  { id: 2, name: 'New Product Launch', goal: 'Brand awareness', platform: 'Facebook',         audience: 'Professionals', budget: '$150', startDate: '2026-12-05', status: 'Active', reach: '8.1K',  ctr: '3.1%' },
  { id: 3, name: 'Holiday Countdown',  goal: 'Engage community', platform: 'Instagram',       audience: 'All',           budget: '$100', startDate: '2026-12-15', status: 'Scheduled', reach: '—', ctr: '—' },
  { id: 4, name: 'Black Friday Deal',  goal: 'Boost sales', platform: 'All channels',        audience: 'All',           budget: '$500', startDate: '2026-11-29', status: 'Ended',    reach: '31.2K', ctr: '6.8%' },
]

const AI_SUGGESTIONS = [
  { title: 'Holiday Gift Guide', desc: 'December is prime gift-buying season. Showcase your products as perfect gifts.', platform: 'Instagram', audience: 'Families & Professionals', budget: '$250' },
  { title: 'New Year New You', desc: 'Tap into resolution-making mindset in early January to push your offerings.', platform: 'Facebook + Instagram', audience: 'Young Adults', budget: '$180' },
  { title: 'Customer Story Campaign', desc: 'Share real customer testimonials — they convert 4× better than product posts.', platform: 'All channels', audience: 'All', budget: '$50' },
]

const STATUS_STYLES: Record<Status, string> = {
  Active:    'bg-emerald-500/15 text-emerald-400',
  Draft:     'bg-slate-700 text-slate-400',
  Scheduled: 'bg-cyan-500/15 text-cyan-400',
  Ended:     'bg-slate-800 text-slate-500',
}

const STATUS_ICONS: Record<Status, React.ReactNode> = {
  Active:    <CheckCircle size={10} />,
  Draft:     <Edit3 size={10} />,
  Scheduled: <Clock size={10} />,
  Ended:     <AlertCircle size={10} />,
}

export default function CampaignPlanner() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL)
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', goal: '', platform: '', audience: '', budget: '', startDate: '' })

  const set = (k: keyof typeof form, v: string) => setForm(p => ({ ...p, [k]: v }))

  const addCampaign = () => {
    if (!form.name) return
    setCampaigns(p => [...p, {
      id: Date.now(),
      ...form,
      status: 'Draft',
      reach: '—',
      ctr: '—',
    }])
    setForm({ name: '', goal: '', platform: '', audience: '', budget: '', startDate: '' })
    setShowForm(false)
  }

  const remove = (id: number) => setCampaigns(p => p.filter(c => c.id !== id))

  const inputCls = 'w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-500 transition-all'

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 slide-up">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 border border-cyan-500/30 flex items-center justify-center">
            <Megaphone size={22} className="text-cyan-400" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-white">Campaign Planner</h1>
            <p className="text-slate-500 text-sm">Plan, track, and launch your marketing campaigns.</p>
          </div>
        </div>
        <button
          onClick={() => setShowForm(v => !v)}
          className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-sm hover:scale-105 transition-all glow-teal"
        >
          <Plus size={16} /> New Campaign
        </button>
      </div>

      {/* New campaign form */}
      {showForm && (
        <div className="bg-slate-900 border border-teal-500/30 rounded-2xl p-6 mb-6 slide-up glow-teal-sm">
          <h3 className="font-bold text-white mb-4">Create New Campaign</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
            <div className="col-span-2 md:col-span-1">
              <label className="text-xs text-slate-400 mb-1 block">Campaign Name *</label>
              <input className={inputCls} placeholder="e.g. Holiday Sale 2026" value={form.name} onChange={e => set('name', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Goal</label>
              <input className={inputCls} placeholder="e.g. Drive sales" value={form.goal} onChange={e => set('goal', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Platform</label>
              <input className={inputCls} placeholder="e.g. Instagram" value={form.platform} onChange={e => set('platform', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Target Audience</label>
              <input className={inputCls} placeholder="e.g. Young Adults" value={form.audience} onChange={e => set('audience', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Budget</label>
              <input className={inputCls} placeholder="e.g. $200" value={form.budget} onChange={e => set('budget', e.target.value)} />
            </div>
            <div>
              <label className="text-xs text-slate-400 mb-1 block">Start Date</label>
              <input className={inputCls} type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)} />
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={addCampaign} className="flex items-center gap-2 bg-teal-500 text-slate-950 font-bold px-5 py-2 rounded-xl text-sm hover:bg-teal-400 transition-all">
              <CheckCircle size={14} /> Create Campaign
            </button>
            <button onClick={() => setShowForm(false)} className="px-5 py-2 rounded-xl text-sm text-slate-400 hover:text-white border border-slate-700 hover:border-slate-600 transition-all">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Stats row */}
      <div className="grid grid-cols-4 gap-4 mb-6 slide-up-d1">
        {[
          { label: 'Total Campaigns', val: campaigns.length },
          { label: 'Active',    val: campaigns.filter(c => c.status === 'Active').length },
          { label: 'Scheduled', val: campaigns.filter(c => c.status === 'Scheduled').length },
          { label: 'Completed', val: campaigns.filter(c => c.status === 'Ended').length },
        ].map(s => (
          <div key={s.label} className="bg-slate-900 border border-slate-800 rounded-xl p-4 text-center">
            <div className="text-2xl font-black gradient-text">{s.val}</div>
            <div className="text-xs text-slate-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Campaign list */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden mb-6 slide-up-d2">
        <div className="px-6 py-4 border-b border-slate-800 flex items-center gap-2">
          <Megaphone size={16} className="text-cyan-400" />
          <span className="font-bold text-white">All Campaigns</span>
        </div>
        <div className="divide-y divide-slate-800/50">
          {campaigns.map(c => (
            <div key={c.id} className="px-6 py-4 flex items-center gap-4 hover:bg-slate-800/30 transition-colors group">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-white text-sm">{c.name}</span>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${STATUS_STYLES[c.status]}`}>
                    {STATUS_ICONS[c.status]} {c.status}
                  </span>
                </div>
                <div className="flex flex-wrap gap-3 text-xs text-slate-500">
                  {c.goal && <span><Target size={10} className="inline mr-1" />{c.goal}</span>}
                  {c.platform && <span>{c.platform}</span>}
                  {c.audience && <span><Users size={10} className="inline mr-1" />{c.audience}</span>}
                  {c.budget && <span>{c.budget}</span>}
                </div>
              </div>
              <div className="text-right hidden md:block">
                <div className="text-sm font-bold text-white">{c.reach}</div>
                <div className="text-xs text-slate-500">reach</div>
              </div>
              <div className="text-right hidden md:block">
                <div className="text-sm font-bold text-teal-400">{c.ctr}</div>
                <div className="text-xs text-slate-500">CTR</div>
              </div>
              <button onClick={() => remove(c.id)} className="opacity-0 group-hover:opacity-100 p-2 rounded-lg text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-all">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* AI suggestions */}
      <div className="slide-up-d3">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-5 h-5 rounded-md bg-teal-500/20 flex items-center justify-center">
            <Target size={12} className="text-teal-400" />
          </div>
          <span className="font-bold text-white text-sm">AI Campaign Suggestions</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {AI_SUGGESTIONS.map((s, i) => (
            <div key={i} className="bg-slate-900 border border-slate-800 hover:border-teal-500/30 rounded-2xl p-5 transition-all group cursor-pointer">
              <div className="font-bold text-white text-sm mb-2">{s.title}</div>
              <p className="text-slate-500 text-xs mb-4 leading-relaxed">{s.desc}</p>
              <div className="space-y-1 text-xs text-slate-500 mb-4">
                <div>Platform: <span className="text-slate-300">{s.platform}</span></div>
                <div>Audience: <span className="text-slate-300">{s.audience}</span></div>
                <div>Est. Budget: <span className="text-teal-400">{s.budget}</span></div>
              </div>
              <button className="flex items-center gap-1 text-teal-400 text-xs font-semibold hover:text-teal-300 group-hover:translate-x-1 transition-all">
                Use this idea <ChevronRight size={12} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
