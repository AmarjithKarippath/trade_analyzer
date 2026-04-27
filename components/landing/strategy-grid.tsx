'use client'

import { Button } from '@/components/ui/button'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StrategyGridProps {
  onGetStarted: () => void
}

export function StrategyGrid({ onGetStarted }: StrategyGridProps) {
  const strategies = [
    {
      name: 'ICT Model 3',
      icon: '♻️',
      winRate: '65.4%',
      trades: 234,
      profitFactor: 4.2,
      color: 'from-green-500 to-emerald-500',
    },
    {
      name: 'Morning Top Reversal',
      icon: '🌅',
      winRate: '58.2%',
      trades: 156,
      profitFactor: 3.1,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Absorption Reversal',
      icon: '💪',
      winRate: '71.3%',
      trades: 89,
      profitFactor: 5.6,
      color: 'from-orange-500 to-yellow-500',
    },
    {
      name: 'Supply Reversal',
      icon: '📈',
      winRate: '52.1%',
      trades: 145,
      profitFactor: 2.8,
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Break & Retest',
      icon: '🔄',
      winRate: '64.7%',
      trades: 198,
      profitFactor: 4.5,
      color: 'from-red-500 to-pink-500',
    },
    {
      name: 'Support/Resistance',
      icon: '🎯',
      winRate: '56.8%',
      trades: 167,
      profitFactor: 3.3,
      color: 'from-indigo-500 to-purple-500',
    },
  ]

  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Track Multiple <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">Trading Strategies</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Monitor and compare the performance of all your trading strategies in one place
          </p>
        </div>

        {/* Strategy Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {strategies.map((strategy, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-xl p-6 backdrop-blur-sm hover:border-purple-400/50 transition-all duration-300 hover:shadow-2xl hover:scale-105"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${strategy.color} opacity-0 group-hover:opacity-10 rounded-xl transition-all duration-300`}></div>

              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{strategy.icon}</span>
                    <h3 className="text-lg font-bold text-white">{strategy.name}</h3>
                  </div>
                </div>

                {/* Metrics */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Win Rate</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold">{strategy.winRate}</span>
                      <TrendingUp className="w-4 h-4 text-green-400" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Total Trades</span>
                    <span className="text-white font-semibold">{strategy.trades}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Profit Factor</span>
                    <span className={`font-semibold ${strategy.profitFactor > 3 ? 'text-green-400' : 'text-yellow-400'}`}>
                      {strategy.profitFactor}x
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${strategy.color}`}
                      style={{ width: `${(parseFloat(strategy.winRate) / 100) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { label: 'Total Strategies', value: '12+', icon: '📊' },
            { label: 'Avg Win Rate', value: '61.3%', icon: '✓' },
            { label: 'Best Strategy', value: '$89.5K', icon: '🏆' },
            { label: 'Total P&L', value: '$427.3K', icon: '💰' },
          ].map((stat, index) => (
            <div key={index} className="bg-white/5 border border-white/10 rounded-lg p-4 text-center hover:bg-white/10 transition-all duration-300">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-gray-400 text-sm mb-1">{stat.label}</div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button
            onClick={onGetStarted}
            className="px-8 py-6 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:to-pink-600 text-white font-semibold text-lg rounded-lg transition-all duration-200 shadow-lg hover:shadow-2xl transform hover:scale-105"
          >
            Start Tracking Now
          </Button>
        </div>
      </div>
    </section>
  )
}
