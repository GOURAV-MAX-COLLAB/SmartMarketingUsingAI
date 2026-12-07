import { useState } from 'react'
import Navigation from '@/components/Navigation'
import Landing from '@/components/Landing'
import Dashboard from '@/components/Dashboard'
import BusinessProfile from '@/components/BusinessProfile'
import ContentGenerator from '@/components/ContentGenerator'
import CampaignPlanner from '@/components/CampaignPlanner'
import CustomerSegments from '@/components/CustomerSegments'
import Analytics from '@/components/Analytics'
import PromotionalOffers from '@/components/PromotionalOffers'

export type Page =
  | 'landing'
  | 'dashboard'
  | 'profile'
  | 'content'
  | 'campaigns'
  | 'segments'
  | 'analytics'
  | 'offers'

function App() {
  const [page, setPage] = useState<Page>('landing')

  if (page === 'landing') {
    return <Landing onGetStarted={() => setPage('dashboard')} />
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Navigation currentPage={page} onNavigate={setPage} />
      <main className="flex-1 ml-64 min-h-screen overflow-y-auto">
        {page === 'dashboard'  && <Dashboard onNavigate={setPage} />}
        {page === 'profile'    && <BusinessProfile />}
        {page === 'content'    && <ContentGenerator />}
        {page === 'campaigns'  && <CampaignPlanner />}
        {page === 'segments'   && <CustomerSegments />}
        {page === 'analytics'  && <Analytics />}
        {page === 'offers'     && <PromotionalOffers />}
      </main>
    </div>
  )
}

export default App
