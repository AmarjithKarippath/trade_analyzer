'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Check } from 'lucide-react'

interface CTASectionProps {
  onGetStarted: () => void
}

export function CTASection({ onGetStarted }: CTASectionProps) {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Main CTA Container */}
        <div className="relative bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-3xl p-12 md:p-16 backdrop-blur-sm overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-10 right-10 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
            <div className="absolute bottom-10 left-10 w-40 h-40 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
          </div>

          <div className="relative z-10">
            {/* Content */}
            <div className="text-center mb-8">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Master Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">Trading?</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
                Join hundreds of traders who are already using TradeZella to analyze, optimize, and improve their trading performance.
              </p>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {[
                'Early access to all features',
                'Priority customer support',
                'Exclusive trading insights',
                'Lifetime discount on premium plan',
              ].map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-white">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button
                onClick={onGetStarted}
                className="px-8 py-6 bg-gradient-to-r from-purple-600 via-pink-500 to-purple-600 hover:from-purple-700 hover:to-pink-600 text-white font-semibold text-lg rounded-lg transition-all duration-200 shadow-lg hover:shadow-2xl transform hover:scale-105 flex items-center gap-2"
              >
                Join Waitlist <ArrowRight className="w-5 h-5" />
              </Button>
              <p className="text-gray-400">✨ Limited spots available for early access</p>
            </div>

            {/* Social Proof */}
            <div className="mt-12 pt-8 border-t border-white/10 text-center">
              <p className="text-gray-400 text-sm mb-4">Trusted by traders worldwide</p>
              <div className="flex justify-center items-center gap-6 flex-wrap">
                {[
                  { name: 'John D.', role: 'Day Trader' },
                  { name: 'Sarah M.', role: 'Swing Trader' },
                  { name: 'Mike R.', role: 'Algo Trader' },
                ].map((person, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center text-white font-semibold">
                      {person.name[0]}
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-semibold text-white">{person.name}</div>
                      <div className="text-xs text-gray-400">{person.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="text-center mt-12">
          <p className="text-gray-400 text-sm">
            No credit card required. We&apos;ll send you updates about features, pricing, and launch date.
          </p>
        </div>
      </div>
    </section>
  )
}
