import { type Page } from '@/App'
import { Sparkles, Megaphone, Users, BarChart3, Tag, TrendingUp, ArrowRight, Zap, Building2, CheckCircle } from 'lucide-react'

interface Props {
  onNavigate: (p: Page) => void
}

const QUICK_ACTIONS = [
  { page: 'content'   as Page, icon: <Sparkles size={20} className="text-teal-400" />,   label: 'Generate Content',   desc: 'AI captions & posts',  color: 'from-teal-500/15 to-teal-500/5',   border: 'border-teal-500/25' },
  { page: 'campaigns' as Page, icon: <Megaphone size={20} className="text-cyan-400" />,   label: 'New Campaign',       desc: 'Plan your next launch', color: 'from-cyan-500/15 to-cyan-500/5',    border: 'border-cyan-500/25' },
  { page: 'segments'  as Page, icon: <Users size={20} className="text-emerald-400" />,    label: 'View Segments',      desc: 'Know your customers',  color: 'from-emerald-500/15 to-emerald-500/5', border: 'border-emerald-500/25' },
  { page: 'offers'    as Page, icon: <Tag size={20} className="text-orange-400" />,        label: 'Create Offer',       desc: 'Discounts & promos',   color: 'from-orange-500/15 to-orange-500/5',  border: 'border-orange-500/25' },
]

const RECENT_CAMPAIGNS = [
  { name: 'Summer Flash Sale',    platform: 'Instagram',  status: 'Active',  reach: '12.4K', change: '+18%' },
  { name: 'Product Launch Post',  platform: 'Facebook',   status: 'Active',  reach: '8.1K',  change: '+9%' },
  { name: 'Weekend Deal Promo',   platform: 'WhatsApp',   status: 'Ended',   reach: '5.6K',  change: '+4%' },
  { name: 'Customer Story Reel',  platform: 'Instagram',  status: 'Draft',   reach: '—',     change: '—' },
]

const METRICS = [
  { label: 'Total Reach',    value: '48.2K', change: '+12.4%', up: true,  icon: <TrendingUp size={16} /> },
  { label: 'Engagement',     value: '6.8K',  change: '+8.1%',  up: true,  icon: <Zap size={16} /> },
  { label: 'Active Campaigns', value: '3',   change: '+1',     up: true,  icon: <Megaphone size={16} /> },
  { label: 'AI Posts Created', value: '127', change: 'this month', up: null, icon: <Sparkles size={16} /> },
]

export default function Dashboard({ onNavigate }: Props) {
  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8 slide-up">
        <div className="text-slate-500 text-sm mb-1">Monday, 7 December 2026</div>
        <h1 className="text-3xl font-black text-white">Welcome back! <span className="gradient-text">Here's your overview.</span></h1>
      </div>

      {/* Alert: profile incomplete */}
      <div className="mb-6 bg-teal-500/10 border border-teal-500/30 rounded-xl p-4 flex items-center justify-between slide-up-d1">
        <div className="flex items-center gap-3">
          <Building2 size={18} className="text-teal-400" />
          <span className="text-sm text-teal-200">Complete your business profile to unlock personalised AI suggestions.</span>
        </div>
        <button
          onClick={() => onNavigate('profile')}
          className="text-xs font-semibold text-teal-400 hover:text-teal-300 flex items-center gap-1 whitespace-nowrap"
        >
          Complete profile <ArrowRight size={12} />
        </button>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8 slide-up-d2">
        {METRICS.map((m) => (
          <div key={m.label} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-500 text-xs font-medium uppercase tracking-wide">{m.label}</span>
              <span className="text-teal-400">{m.icon}</span>
            </div>
            <div className="text-3xl font-black text-white mb-1">{m.value}</div>
            <div className={`text-xs font-medium ${m.up === true ? 'text-emerald-400' : m.up === false ? 'text-red-400' : 'text-slate-500'}`}>
              {m.up === true && '↑ '}{m.change}
            </div>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mb-8 slide-up-d3">
        <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {QUICK_ACTIONS.map((a) => (
            <button
              key={a.page}
              onClick={() => onNavigate(a.page)}
              className={`bg-gradient-to-br ${a.color} border ${a.border} rounded-2xl p-5 text-left hover:scale-[1.02] transition-all duration-200 group`}
            >
              <div className="mb-3">{a.icon}</div>
              <div className="font-bold text-white text-sm mb-1">{a.label}</div>
              <div className="text-slate-500 text-xs">{a.desc}</div>
              <ArrowRight size={14} className="text-slate-600 group-hover:text-slate-400 mt-3 transition-colors" />
            </button>
          ))}
        </div>
      </div>

      {/* Recent campaigns */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden slide-up-d4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
          <h2 className="font-bold text-white">Recent Campaigns</h2>
          <button onClick={() => onNavigate('campaigns')} className="text-teal-400 text-xs hover:text-teal-300 flex items-center gap-1">
            View all <ArrowRight size={12} />
          </button>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-xs text-slate-500 uppercase tracking-wide border-b border-slate-800">
              <th className="text-left px-6 py-3">Campaign</th>
              <th className="text-left px-6 py-3">Platform</th>
              <th className="text-left px-6 py-3">Status</th>
              <th className="text-left px-6 py-3">Reach</th>
              <th className="text-left px-6 py-3">Change</th>
            </tr>
          </thead>
          <tbody>
            {RECENT_CAMPAIGNS.map((c, i) => (
              <tr key={i} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-white">{c.name}</td>
                <td className="px-6 py-4 text-sm text-slate-400">{c.platform}</td>
                <td className="px-6 py-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    c.status === 'Active' ? 'bg-emerald-500/15 text-emerald-400' :
                    c.status === 'Draft'  ? 'bg-slate-700 text-slate-400' :
                    'bg-slate-800 text-slate-500'
                  }`}>
                    {c.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-white">{c.reach}</td>
                <td className="px-6 py-4 text-sm text-emerald-400">{c.change !== '—' ? `↑ ${c.change}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* AI insight banner */}
      <div className="mt-6 bg-gradient-to-r from-teal-900/40 to-cyan-900/30 border border-teal-500/25 rounded-2xl p-5 flex gap-4 items-start">
        <div className="w-10 h-10 rounded-xl bg-teal-500/20 border border-teal-500/30 flex items-center justify-center shrink-0">
          <Sparkles size={18} className="text-teal-400" />
        </div>
        <div>
          <div className="font-semibold text-white text-sm mb-1">AI Insight</div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Your Instagram campaigns perform <span className="text-teal-300 font-medium">2.1× better</span> on
            Tuesdays and Thursdays between 6–8 PM. Consider scheduling your next post during those windows to maximise reach.
          </p>
        </div>
        <CheckCircle size={18} className="text-teal-500 shrink-0 mt-0.5" />
      </div>
    </div>
  )
}
