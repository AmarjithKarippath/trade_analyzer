'use client'

import { Button } from '@/components/ui/button'
import { TrendingUp, BarChart3, PieChart } from 'lucide-react'

interface AnalyticsShowcaseProps {
  onGetStarted: () => void
}

export function AnalyticsShowcase({ onGetStarted }: AnalyticsShowcaseProps) {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Comprehensive Trade <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Analytics</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Track, analyze, and optimize every trade with detailed performance metrics and insights
          </p>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Trade Performance Card */}
          <div className="group relative bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/50 transition-all duration-300 hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-2xl transition-all duration-300"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">Trade Performance</h3>
                <PieChart className="w-6 h-6 text-pink-400" />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-gray-300">Total Trades</span>
                  <span className="text-2xl font-bold text-white">87</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-gray-300">Win Rate</span>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-green-400">53.65%</span>
                    <div className="w-24 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-green-400 to-green-500" style={{ width: '53.65%' }}></div>
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-gray-300">Profit Factor</span>
                  <span className="text-2xl font-bold text-purple-400">5.0</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Missed Trades</span>
                  <span className="text-2xl font-bold text-red-400">54</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <div className="text-gray-300 text-sm mb-2">Net P&L</div>
                <div className="text-3xl font-bold text-green-400">$27,649.61</div>
              </div>
            </div>
          </div>

          {/* P&L Distribution Card */}
          <div className="group relative bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/50 transition-all duration-300 hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-2xl transition-all duration-300"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-white">P&L Distribution</h3>
                <BarChart3 className="w-6 h-6 text-purple-400" />
              </div>

              {/* Simple Bar Chart Mockup */}
              <div className="space-y-3">
                {[
                  { label: 'Day 1', value: 45, color: 'from-green-400 to-green-500' },
                  { label: 'Day 2', value: 28, color: 'from-red-400 to-red-500' },
                  { label: 'Day 3', value: 72, color: 'from-green-400 to-green-500' },
                  { label: 'Day 4', value: 55, color: 'from-green-400 to-green-500' },
                  { label: 'Day 5', value: 18, color: 'from-red-400 to-red-500' },
                ].map((item, index) => (
                  <div key={index} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-300">{item.label}</span>
                      <span className="text-white font-semibold">${item.value * 500}</span>
                    </div>
                    <div className="w-full h-6 bg-gray-700 rounded-lg overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${item.color} transition-all duration-500`}
                        style={{ width: `${item.value}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-4">
                <div>
                  <div className="text-gray-400 text-sm">Best Day</div>
                  <div className="text-xl font-bold text-green-400">$36,000</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm">Avg Day</div>
                  <div className="text-xl font-bold text-purple-400">$5,530</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            {
              title: 'Real-time Tracking',
              description: 'Monitor your trades and performance metrics as they happen',
              icon: '📊',
            },
            {
              title: 'Strategy Analysis',
              description: 'Compare performance across multiple trading strategies',
              icon: '🎯',
            },
            {
              title: 'Risk Management',
              description: 'Detailed risk metrics and drawdown analysis',
              icon: '🛡️',
            },
          ].map((feature, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={onGetStarted}
            className="px-8 py-6 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:to-pink-600 text-white font-semibold text-lg rounded-lg transition-all duration-200 shadow-lg hover:shadow-2xl transform hover:scale-105"
          >
            Join Waitlist Now
          </Button>
        </div>
      </div>
    </section>
  )
}
