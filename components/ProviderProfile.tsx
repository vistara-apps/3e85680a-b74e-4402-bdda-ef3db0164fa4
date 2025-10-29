'use client';

import { StarIcon, UserGroupIcon, ChartBarIcon, CheckBadgeIcon } from '@heroicons/react/24/solid';

export function ProviderProfile({ address }: { address: string }) {
  const provider = {
    address,
    name: 'CryptoWhale',
    description: 'Professional trader with 5+ years experience in crypto markets. Specializing in BTC, ETH, and major altcoins with a focus on technical analysis and risk management.',
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
    winRate: 72.5,
    roi: 145.2,
    totalSignals: 342,
    subscribers: 1247,
    reputationScore: 94,
    verified: true,
    joinedDate: 'Jan 2023',
  };

  return (
    <div className="bg-surface rounded-xl p-8 border border-gray-800 shadow-depth">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex-shrink-0">
          <img
            src={provider.profilePicture}
            alt={provider.name}
            className="w-32 h-32 rounded-full border-4 border-primary"
          />
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-3xl font-bold">{provider.name}</h1>
                {provider.verified && (
                  <CheckBadgeIcon className="w-8 h-8 text-primary" />
                )}
              </div>
              <p className="text-sm text-textSecondary font-mono mb-2">{provider.address}</p>
              <p className="text-sm text-textSecondary">Member since {provider.joinedDate}</p>
            </div>
            <div className="flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full">
              <StarIcon className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold text-primary">{provider.reputationScore}</span>
            </div>
          </div>

          <p className="text-textSecondary mb-6">{provider.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-bg rounded-lg p-4">
              <div className="text-xs text-textSecondary mb-1">Win Rate</div>
              <div className="text-2xl font-bold text-success">{provider.winRate}%</div>
            </div>
            <div className="bg-bg rounded-lg p-4">
              <div className="text-xs text-textSecondary mb-1">Total ROI</div>
              <div className="text-2xl font-bold text-primary">+{provider.roi}%</div>
            </div>
            <div className="bg-bg rounded-lg p-4">
              <div className="text-xs text-textSecondary mb-1">Signals</div>
              <div className="text-2xl font-bold flex items-center gap-2">
                <ChartBarIcon className="w-5 h-5 text-accent" />
                {provider.totalSignals}
              </div>
            </div>
            <div className="bg-bg rounded-lg p-4">
              <div className="text-xs text-textSecondary mb-1">Subscribers</div>
              <div className="text-2xl font-bold flex items-center gap-2">
                <UserGroupIcon className="w-5 h-5 text-accent" />
                {provider.subscribers}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
