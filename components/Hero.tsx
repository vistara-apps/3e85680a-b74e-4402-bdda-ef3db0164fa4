'use client';

import { ArrowRightIcon, ShieldCheckIcon, CurrencyDollarIcon, ChartBarIcon } from '@heroicons/react/24/solid';

export function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-surface to-bg">
      <div className="max-w-7xl mx-auto px-6 py-2xl">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Decentralized Trading Signals
          </h1>
          <p className="text-xl text-textSecondary mb-xl max-w-3xl mx-auto">
            Discover verified signal providers with transparent on-chain performance. 
            Subscribe or pay-per-signal with zero gas fees on BSC.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-2xl">
            <button className="px-8 py-4 bg-primary text-bg font-bold rounded-lg hover:bg-accent transition-smooth flex items-center gap-2 shadow-card">
              Explore Providers
              <ArrowRightIcon className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 bg-surface text-textPrimary font-semibold rounded-lg hover:bg-gray-800 transition-smooth border border-gray-700">
              Learn More
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-surface p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-smooth">
              <ShieldCheckIcon className="w-12 h-12 text-primary mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Verified Performance</h3>
              <p className="text-sm text-textSecondary">
                Immutable on-chain track records you can trust
              </p>
            </div>

            <div className="bg-surface p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-smooth">
              <CurrencyDollarIcon className="w-12 h-12 text-success mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Flexible Payments</h3>
              <p className="text-sm text-textSecondary">
                Subscribe or buy individual signals with B402 gasless payments
              </p>
            </div>

            <div className="bg-surface p-6 rounded-xl border border-gray-800 hover:border-primary/50 transition-smooth">
              <ChartBarIcon className="w-12 h-12 text-accent mb-4 mx-auto" />
              <h3 className="text-lg font-semibold mb-2">Real-time Insights</h3>
              <p className="text-sm text-textSecondary">
                Get actionable trading signals from top performers
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
