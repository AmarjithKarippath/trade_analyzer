'use client'

import { useState } from 'react'
import { HeroSection } from '@/components/landing/hero-section'
import { AnalyticsShowcase } from '@/components/landing/analytics-showcase'
import { StrategyGrid } from '@/components/landing/strategy-grid'
import { PerformanceMetrics } from '@/components/landing/performance-metrics'
import { CTASection } from '@/components/landing/cta-section'
import { WaitingListModal } from '@/components/landing/waiting-list-modal'

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)

  const handleGetStarted = () => {
    setModalOpen(true)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Noise texture background */}
      <div className="fixed inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="2" /%3E%3C/filter%3E%3Crect width="100%" height="100%" fill="white" filter="url(%23noiseFilter)" /%3E%3C/svg%3E")',
        backgroundSize: '400px 400px',
      }}></div>

      <div className="relative z-0">
        <HeroSection onGetStarted={handleGetStarted} />
        <AnalyticsShowcase onGetStarted={handleGetStarted} />
        <StrategyGrid onGetStarted={handleGetStarted} />
        <PerformanceMetrics onGetStarted={handleGetStarted} />
        <CTASection onGetStarted={handleGetStarted} />
      </div>

      <WaitingListModal open={modalOpen} onOpenChange={setModalOpen} />
    </main>
  )
}
