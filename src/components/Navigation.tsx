import { type Page } from '@/App'
import {
  LayoutDashboard, Building2, Sparkles, Megaphone,
  Users, BarChart3, Tag, Zap, ChevronRight
} from 'lucide-react'

interface NavItem {
  id: Page
  label: string
  icon: React.ReactNode
  description: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',  label: 'Dashboard',      icon: <LayoutDashboard size={18} />, description: 'Overview' },
  { id: 'profile',    label: 'Business Profile',icon: <Building2 size={18} />,       description: 'Your brand' },
  { id: 'content',    label: 'AI Content',      icon: <Sparkles size={18} />,        description: 'Generate posts' },
  { id: 'campaigns',  label: 'Campaigns',       icon: <Megaphone size={18} />,       description: 'Plan & launch' },
  { id: 'segments',   label: 'Customers',       icon: <Users size={18} />,           description: 'Segmentation' },
  { id: 'analytics',  label: 'Analytics',       icon: <BarChart3 size={18} />,       description: 'Performance' },
  { id: 'offers',     label: 'Offers',          icon: <Tag size={18} />,             description: 'Promotions' },
]

interface Props {
  currentPage: Page
  onNavigate: (p: Page) => void
}

export default function Navigation({ currentPage, onNavigate }: Props) {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-slate-900 border-r border-slate-800 flex flex-col z-40">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-500 flex items-center justify-center glow-teal-sm">
            <Zap size={18} className="text-white" />
          </div>
          <div>
            <div className="font-bold text-white text-sm leading-tight">MarketMate</div>
            <div className="text-[11px] text-teal-400 font-medium tracking-wide">AI Platform</div>
          </div>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold px-3 mb-3">
          Navigation
        </div>
        {NAV_ITEMS.map((item) => {
          const active = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-200 group ${
                active
                  ? 'bg-teal-500/15 text-teal-300 border border-teal-500/30'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
              }`}
            >
              <span className={active ? 'text-teal-400' : 'text-slate-500 group-hover:text-slate-300'}>
                {item.icon}
              </span>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium truncate">{item.label}</div>
                <div className={`text-[11px] truncate ${active ? 'text-teal-500' : 'text-slate-600'}`}>
                  {item.description}
                </div>
              </div>
              {active && <ChevronRight size={14} className="text-teal-500 shrink-0" />}
            </button>
          )
        })}
      </nav>

      {/* Bottom badge */}
      <div className="px-4 py-4 border-t border-slate-800">
        <div className="rounded-xl bg-gradient-to-br from-teal-900/50 to-cyan-900/30 border border-teal-700/30 p-3">
          <div className="text-xs font-semibold text-teal-300 mb-1">AI-Powered</div>
          <div className="text-[11px] text-slate-400 leading-relaxed">
            Smart suggestions based on your business data.
          </div>
        </div>
      </div>
    </aside>
  )
}
