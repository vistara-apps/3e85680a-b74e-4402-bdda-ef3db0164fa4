'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ProviderGrid } from '@/components/ProviderGrid';
import { FeaturedSignals } from '@/components/FeaturedSignals';
import { Stats } from '@/components/Stats';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'providers' | 'signals'>('providers');

  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Stats />
      
      <div className="max-w-7xl mx-auto px-6 py-xl">
        <div className="flex gap-4 mb-lg border-b border-gray-800">
          <button
            onClick={() => setActiveTab('providers')}
            className={`px-6 py-3 font-semibold transition-smooth ${
              activeTab === 'providers'
                ? 'text-primary border-b-2 border-primary'
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            Top Providers
          </button>
          <button
            onClick={() => setActiveTab('signals')}
            className={`px-6 py-3 font-semibold transition-smooth ${
              activeTab === 'signals'
                ? 'text-primary border-b-2 border-primary'
                : 'text-textSecondary hover:text-textPrimary'
            }`}
          >
            Featured Signals
          </button>
        </div>

        {activeTab === 'providers' ? <ProviderGrid /> : <FeaturedSignals />}
      </div>
    </div>
  );
}
