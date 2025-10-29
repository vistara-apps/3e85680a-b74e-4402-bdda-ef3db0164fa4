'use client';

import { Header } from '@/components/Header';
import { ProviderGrid } from '@/components/ProviderGrid';
import { MagnifyingGlassIcon, FunnelIcon } from '@heroicons/react/24/solid';

export default function ProvidersPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-xl">
        <div className="mb-xl">
          <h1 className="text-4xl font-bold mb-4">Discover Signal Providers</h1>
          <p className="text-xl text-textSecondary">
            Find verified traders with transparent on-chain performance
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-4 mb-xl">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="w-5 h-5 text-textSecondary absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search providers..."
              className="w-full pl-12 pr-4 py-3 bg-surface border border-gray-700 rounded-lg focus:border-primary focus:outline-none transition-smooth text-textPrimary"
            />
          </div>
          <button className="px-6 py-3 bg-surface border border-gray-700 rounded-lg hover:border-primary transition-smooth flex items-center gap-2">
            <FunnelIcon className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>

        <ProviderGrid />
      </div>
    </div>
  );
}
