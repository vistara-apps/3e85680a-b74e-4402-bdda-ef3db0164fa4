'use client';

import { Header } from '@/components/Header';
import { ProviderProfile } from '@/components/ProviderProfile';
import { SubscriptionTiers } from '@/components/SubscriptionTiers';
import { ProviderSignals } from '@/components/ProviderSignals';
import { PerformanceChart } from '@/components/PerformanceChart';

export default function ProviderPage({ params }: { params: { address: string } }) {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-7xl mx-auto px-6 py-xl">
        <ProviderProfile address={params.address} />
        <div className="grid lg:grid-cols-3 gap-8 mt-xl">
          <div className="lg:col-span-2">
            <PerformanceChart />
            <ProviderSignals address={params.address} />
          </div>
          <div>
            <SubscriptionTiers address={params.address} />
          </div>
        </div>
      </div>
    </div>
  );
}
