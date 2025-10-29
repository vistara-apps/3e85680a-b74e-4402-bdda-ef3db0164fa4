'use client';

import { ProviderCard } from './ProviderCard';

const mockProviders = [
  {
    address: '0x1234...5678',
    name: 'CryptoWhale',
    description: 'Professional trader with 5+ years experience in crypto markets',
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=1',
    winRate: 72.5,
    roi: 145.2,
    totalSignals: 342,
    subscribers: 1247,
    reputationScore: 94,
  },
  {
    address: '0x8765...4321',
    name: 'TechAnalyst',
    description: 'Technical analysis expert specializing in altcoins',
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=2',
    winRate: 68.3,
    roi: 112.8,
    totalSignals: 289,
    subscribers: 892,
    reputationScore: 88,
  },
  {
    address: '0xabcd...efgh',
    name: 'DeFiMaster',
    description: 'DeFi protocol specialist with proven track record',
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=3',
    winRate: 75.1,
    roi: 168.4,
    totalSignals: 421,
    subscribers: 1589,
    reputationScore: 96,
  },
  {
    address: '0x9876...1234',
    name: 'SwingTrader',
    description: 'Swing trading strategies for medium-term gains',
    profilePicture: 'https://api.dicebear.com/7.x/avataaars/svg?seed=4',
    winRate: 64.7,
    roi: 98.3,
    totalSignals: 256,
    subscribers: 634,
    reputationScore: 82,
  },
];

export function ProviderGrid() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-lg">
      {mockProviders.map((provider) => (
        <ProviderCard key={provider.address} provider={provider} />
      ))}
    </div>
  );
}
