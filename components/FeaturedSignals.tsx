'use client';

import { SignalCard } from './SignalCard';

const mockSignals = [
  {
    id: '1',
    provider: 'CryptoWhale',
    providerAddress: '0x1234...5678',
    title: 'BTC Long Position - Strong Support',
    asset: 'BTC/USDT',
    direction: 'buy' as const,
    entryPrice: '42,500 - 43,000',
    takeProfit: ['45,000', '47,500', '50,000'],
    stopLoss: '41,000',
    timestamp: Date.now() - 3600000,
    outcome: 'pending' as const,
    micropayPrice: '0.5',
    tier: 'Premium',
  },
  {
    id: '2',
    provider: 'TechAnalyst',
    providerAddress: '0x8765...4321',
    title: 'ETH Breakout Setup',
    asset: 'ETH/USDT',
    direction: 'buy' as const,
    entryPrice: '2,250 - 2,280',
    takeProfit: ['2,400', '2,550', '2,700'],
    stopLoss: '2,180',
    timestamp: Date.now() - 7200000,
    outcome: 'win' as const,
    micropayPrice: '0.3',
    tier: 'Standard',
  },
  {
    id: '3',
    provider: 'DeFiMaster',
    providerAddress: '0xabcd...efgh',
    title: 'MATIC Short - Resistance Rejection',
    asset: 'MATIC/USDT',
    direction: 'sell' as const,
    entryPrice: '0.85 - 0.87',
    takeProfit: ['0.80', '0.75', '0.70'],
    stopLoss: '0.90',
    timestamp: Date.now() - 10800000,
    outcome: 'pending' as const,
    micropayPrice: '0.4',
    tier: 'Premium',
  },
];

export function FeaturedSignals() {
  return (
    <div className="grid md:grid-cols-2 gap-6 mt-lg">
      {mockSignals.map((signal) => (
        <SignalCard key={signal.id} signal={signal} />
      ))}
    </div>
  );
}
