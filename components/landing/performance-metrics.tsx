'use client'

import { Button } from '@/components/ui/button'
import { Zap, Activity, Target, Shield } from 'lucide-react'

interface PerformanceMetricsProps {
  onGetStarted: () => void
}

export function PerformanceMetrics({ onGetStarted }: PerformanceMetricsProps) {
  const metrics = [
    {
      title: 'Zella Score',
      value: '83.01',
      description: 'Comprehensive trading performance score',
      icon: <Zap className="w-8 h-8" />,
      color: 'purple',
      details: [
        { label: 'Consistency', value: 'A+' },
        { label: 'Risk Management', value: 'A' },
        { label: 'Profitability', value: 'A+' },
      ],
    },
    {
      title: 'Best Performing Day',
      value: 'Tuesday',
      description: 'Highest average P&L across weeks',
      icon: <Activity className="w-8 h-8" />,
      color: 'pink',
      details: [
        { label: 'Avg P&L', value: '$2,268.75' },
        { label: 'Trades', value: '7' },
        { label: 'Win Rate', value: '100%' },
      ],
    },
    {
      title: 'Risk Score',
      value: '4.5/10',
      description: 'Drawdown and volatility analysis',
      icon: <Shield className="w-8 h-8" />,
      color: 'green',
      details: [
        { label: 'Max Drawdown', value: '-12.4%' },
        { label: 'Win/Loss Ratio', value: '2.1:1' },
        { label: 'Sharpe Ratio', value: '1.82' },
      ],
    },
    {
      title: 'Avg Trade Duration',
      value: '4h 32m',
      description: 'Average holding period per trade',
      icon: <Target className="w-8 h-8" />,
      color: 'blue',
      details: [
        { label: 'Fastest Trade', value: '8m' },
        { label: 'Longest Trade', value: '12h 15m' },
        { label: 'Avg Win', value: '5h 20m' },
      ],
    },
  ]

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Deep Performance <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Metrics</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Access detailed insights into every aspect of your trading performance with our advanced metrics dashboard
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {metrics.map((metric, index) => {
            const colorMap: Record<string, string> = {
              purple: 'from-purple-500 to-purple-600',
              pink: 'from-pink-500 to-rose-600',
              green: 'from-green-500 to-emerald-600',
              blue: 'from-blue-500 to-cyan-600',
            }

            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl p-8 backdrop-blur-sm hover:border-purple-400/50 transition-all duration-300 hover:shadow-2xl overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${colorMap[metric.color]} opacity-10 group-hover:opacity-20 rounded-full blur-3xl transition-all duration-300`}></div>

                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-300 mb-2">{metric.title}</h3>
                      <div className="text-4xl font-bold text-white mb-2">{metric.value}</div>
                      <p className="text-sm text-gray-400">{metric.description}</p>
                    </div>
                    <div className={`text-gray-400 group-hover:text-white transition-all duration-300`}>{metric.icon}</div>
                  </div>

                  {/* Details Grid */}
                  <div className="mt-8 pt-8 border-t border-white/10 space-y-3">
                    {metric.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">{detail.label}</span>
                        <span className="text-white font-semibold">{detail.value}</span>
                      </div>
                    ))}
                  </div>

                  {/* Color accent line */}
                  <div className={`mt-6 h-1 w-full bg-gradient-to-r ${colorMap[metric.color]} rounded-full`}></div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Feature Highlights */}
        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-white mb-6">What You&apos;ll Get</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Daily Insights',
                description: 'Understand your daily performance patterns',
              },
              {
                title: 'Strategy Comparison',
                description: 'Compare returns across different strategies',
              },
              {
                title: 'Risk Analytics',
                description: 'Detailed drawdown and volatility analysis',
              },
              {
                title: 'Trading Journal',
                description: 'Keep notes and track your trading psychology',
              },
              {
                title: 'Calendar Heat Map',
                description: 'Visualize your best and worst trading days',
              },
              {
                title: 'Exit Level Tracker',
                description: 'Optimize your profit targets and stop losses',
              },
              {
                title: 'Performance Charts',
                description: 'Real-time visual representations of your progress',
              },
              {
                title: 'Custom Reports',
                description: 'Generate reports for specific time periods',
              },
            ].map((feature, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                  <h4 className="font-semibold text-white">{feature.title}</h4>
                </div>
                <p className="text-sm text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={onGetStarted}
            className="px-8 py-6 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:to-pink-600 text-white font-semibold text-lg rounded-lg transition-all duration-200 shadow-lg hover:shadow-2xl transform hover:scale-105"
          >
            Get Early Access
          </Button>
        </div>
      </div>
    </section>
  )
}
