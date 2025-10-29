'use client';

import { StarIcon, UserGroupIcon, ChartBarIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

interface Provider {
  address: string;
  name: string;
  description: string;
  profilePicture: string;
  winRate: number;
  roi: number;
  totalSignals: number;
  subscribers: number;
  reputationScore: number;
}

export function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <Link href={`/provider/${provider.address}`}>
      <div className="bg-surface rounded-xl p-6 border border-gray-800 hover:border-primary/50 transition-smooth shadow-depth hover:shadow-card cursor-pointer">
        <div className="flex items-start gap-4 mb-4">
          <img
            src={provider.profilePicture}
            alt={provider.name}
            className="w-16 h-16 rounded-full border-2 border-primary"
          />
          <div className="flex-1">
            <h3 className="text-xl font-bold mb-1">{provider.name}</h3>
            <p className="text-xs text-textSecondary font-mono">{provider.address}</p>
          </div>
          <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full">
            <StarIcon className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-primary">{provider.reputationScore}</span>
          </div>
        </div>

        <p className="text-sm text-textSecondary mb-6 line-clamp-2">{provider.description}</p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-bg rounded-lg p-3">
            <div className="text-xs text-textSecondary mb-1">Win Rate</div>
            <div className="text-lg font-bold text-success">{provider.winRate}%</div>
          </div>
          <div className="bg-bg rounded-lg p-3">
            <div className="text-xs text-textSecondary mb-1">ROI</div>
            <div className="text-lg font-bold text-primary">+{provider.roi}%</div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-textSecondary">
          <div className="flex items-center gap-2">
            <ChartBarIcon className="w-4 h-4" />
            <span>{provider.totalSignals} signals</span>
          </div>
          <div className="flex items-center gap-2">
            <UserGroupIcon className="w-4 h-4" />
            <span>{provider.subscribers} subs</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
