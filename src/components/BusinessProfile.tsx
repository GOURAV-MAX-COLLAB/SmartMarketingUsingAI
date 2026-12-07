import { useState } from 'react'
import { Building2, Save, CheckCircle, MapPin, Globe, Phone, Mail, Users, Tag, ChevronDown } from 'lucide-react'

const INDUSTRIES = [
  'Café / Coffee Shop', 'Restaurant', 'Retail Shop', 'Beauty & Salon',
  'Home Services', 'Clothing & Fashion', 'Electronics', 'Bakery',
  'Fitness & Gym', 'Photography', 'Freelance / Consulting', 'Other',
]

const AUDIENCE_TYPES = ['Young Adults (18–25)', 'Professionals (26–40)', 'Families', 'Seniors (55+)', 'Students', 'Local Community']
const GOALS = ['Increase brand awareness', 'Drive foot traffic', 'Boost online sales', 'Grow social following', 'Promote events', 'Retain existing customers']

export default function BusinessProfile() {
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState({
    name: '',
    industry: '',
    description: '',
    location: '',
    website: '',
    phone: '',
    email: '',
    audience: [] as string[],
    goals: [] as string[],
    budget: '500',
  })

  const set = (k: keyof typeof form, v: string) => setForm(p => ({ ...p, [k]: v }))

  const toggle = (key: 'audience' | 'goals', val: string) => {
    setForm(p => ({
      ...p,
      [key]: p[key].includes(val) ? p[key].filter(x => x !== val) : [...p[key], val],
    }))
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const Field = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div>
      <label className="block text-sm font-semibold text-slate-300 mb-2">{label}</label>
      {children}
    </div>
  )

  const inputCls = 'w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500/30 transition-all'

  return (
    <div className="p-8 max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8 slide-up">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 border border-teal-500/30 flex items-center justify-center">
          <Building2 size={22} className="text-teal-400" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-white">Business Profile</h1>
          <p className="text-slate-500 text-sm">Tell us about your business so AI can personalise your marketing.</p>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 slide-up-d1">
        <div className="flex justify-between text-xs text-slate-400 mb-2">
          <span>Profile completeness</span>
          <span className="text-teal-400 font-semibold">
            {Math.round(
              ([form.name, form.industry, form.description, form.location, form.email].filter(Boolean).length / 5) * 100
            )}%
          </span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full transition-all duration-500"
            style={{ width: `${([form.name, form.industry, form.description, form.location, form.email].filter(Boolean).length / 5) * 100}%` }}
          />
        </div>
      </div>

      <div className="space-y-6 slide-up-d2">
        {/* Basic info */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="font-bold text-white mb-5 flex items-center gap-2 text-sm uppercase tracking-widest text-teal-400">
            <Building2 size={14} /> Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field label="Business Name *">
              <input className={inputCls} placeholder="e.g. The Coffee Corner" value={form.name} onChange={e => set('name', e.target.value)} />
            </Field>
            <Field label="Industry *">
              <div className="relative">
                <select
                  className={inputCls + ' appearance-none'}
                  value={form.industry}
                  onChange={e => set('industry', e.target.value)}
                >
                  <option value="">Select industry…</option>
                  {INDUSTRIES.map(i => <option key={i}>{i}</option>)}
                </select>
                <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
              </div>
            </Field>
            <Field label="Short Description *">
              <textarea
                className={inputCls + ' resize-none'}
                rows={3}
                placeholder="What does your business do? Who do you serve?"
                value={form.description}
                onChange={e => set('description', e.target.value)}
              />
            </Field>
            <div className="space-y-5">
              <Field label="Location *">
                <div className="relative">
                  <MapPin size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input className={inputCls + ' pl-10'} placeholder="City, Country" value={form.location} onChange={e => set('location', e.target.value)} />
                </div>
              </Field>
              <Field label="Monthly Marketing Budget (USD)">
                <div className="flex items-center gap-3">
                  <input type="range" min="100" max="5000" step="100" value={form.budget} onChange={e => set('budget', e.target.value)}
                    className="flex-1 accent-teal-500" />
                  <span className="text-teal-300 font-bold text-sm w-16 text-right">${Number(form.budget).toLocaleString()}</span>
                </div>
              </Field>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="font-bold mb-5 text-sm uppercase tracking-widest text-teal-400 flex items-center gap-2">
            <Mail size={14} /> Contact Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <Field label="Email *">
              <div className="relative">
                <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input className={inputCls + ' pl-10'} type="email" placeholder="hello@business.com" value={form.email} onChange={e => set('email', e.target.value)} />
              </div>
            </Field>
            <Field label="Phone">
              <div className="relative">
                <Phone size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input className={inputCls + ' pl-10'} placeholder="+1 234 567 890" value={form.phone} onChange={e => set('phone', e.target.value)} />
              </div>
            </Field>
            <Field label="Website">
              <div className="relative">
                <Globe size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
                <input className={inputCls + ' pl-10'} placeholder="www.yourbusiness.com" value={form.website} onChange={e => set('website', e.target.value)} />
              </div>
            </Field>
          </div>
        </div>

        {/* Target audience */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="font-bold mb-2 text-sm uppercase tracking-widest text-teal-400 flex items-center gap-2">
            <Users size={14} /> Target Audience
          </h2>
          <p className="text-slate-500 text-xs mb-4">Select all that apply — AI uses this to personalise content.</p>
          <div className="flex flex-wrap gap-2">
            {AUDIENCE_TYPES.map(a => (
              <button
                key={a}
                onClick={() => toggle('audience', a)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  form.audience.includes(a)
                    ? 'bg-teal-500/20 border-teal-500/50 text-teal-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
              >
                {form.audience.includes(a) && <CheckCircle size={10} className="inline mr-1" />}
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Goals */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="font-bold mb-2 text-sm uppercase tracking-widest text-teal-400 flex items-center gap-2">
            <Tag size={14} /> Marketing Goals
          </h2>
          <p className="text-slate-500 text-xs mb-4">What do you want to achieve?</p>
          <div className="flex flex-wrap gap-2">
            {GOALS.map(g => (
              <button
                key={g}
                onClick={() => toggle('goals', g)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  form.goals.includes(g)
                    ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:border-slate-600'
                }`}
              >
                {form.goals.includes(g) && <CheckCircle size={10} className="inline mr-1" />}
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Save button */}
        <button
          onClick={handleSave}
          className={`w-full flex items-center justify-center gap-2 font-bold py-4 rounded-xl text-base transition-all duration-200 ${
            saved
              ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
              : 'bg-gradient-to-r from-teal-500 to-cyan-500 text-slate-950 hover:scale-[1.01] glow-teal'
          }`}
        >
          {saved ? <><CheckCircle size={18} /> Profile Saved!</> : <><Save size={18} /> Save Business Profile</>}
        </button>
      </div>
    </div>
  )
}
