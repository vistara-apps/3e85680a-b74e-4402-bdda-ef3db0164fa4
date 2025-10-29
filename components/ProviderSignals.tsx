'use client';

import { SignalCard } from './SignalCard';

export function ProviderSignals({ address }: { address: string }) {
  const signals = [
    {
      id: '1',
      provider: 'CryptoWhale',
      providerAddress: address,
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
      provider: 'CryptoWhale',
      providerAddress: address,
      title: 'ETH Accumulation Zone',
      asset: 'ETH/USDT',
      direction: 'buy' as const,
      entryPrice: '2,250 - 2,280',
      takeProfit: ['2,400', '2,550', '2,700'],
      stopLoss: '2,180',
      timestamp: Date.now() - 7200000,
      outcome: 'win' as const,
      micropayPrice: '0.3',
      tier: 'Basic',
    },
  ];

  return (
    <div className="mt-xl">
      <h2 className="text-2xl font-bold mb-6">Recent Signals</h2>
      <div className="space-y-6">
        {signals.map((signal) => (
          <SignalCard key={signal.id} signal={signal} />
        ))}
      </div>
    </div>
  );
}
