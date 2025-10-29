'use client';

import { CheckIcon, SparklesIcon } from '@heroicons/react/24/solid';
import { useB402Payment } from '@/hooks/useB402Payment';
import { useState } from 'react';

export function SubscriptionTiers({ address }: { address: string }) {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const { pay } = useB402Payment();

  const tiers = [
    {
      id: 'basic',
      name: 'Basic',
      price: '10',
      period: '7 days',
      features: [
        'Access to basic signals',
        'Daily market updates',
        'Community chat access',
      ],
    },
    {
      id: 'premium',
      name: 'Premium',
      price: '35',
      period: '30 days',
      features: [
        'All Basic features',
        'Premium signals',
        'Priority support',
        'Risk management guides',
        'Weekly market analysis',
      ],
      popular: true,
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '90',
      period: '90 days',
      features: [
        'All Premium features',
        'Exclusive VIP signals',
        '1-on-1 consultation',
        'Custom alerts',
        'Portfolio review',
      ],
    },
  ];

  const handleSubscribe = async (tier: typeof tiers[0]) => {
    setIsProcessing(true);
    setSelectedTier(tier.id);
    try {
      await pay({
        amount: tier.price,
        recipientAddress: address,
      });
      alert(`Successfully subscribed to ${tier.name} tier!`);
    } catch (error) {
      console.error('Subscription failed:', error);
      alert('Subscription failed. Please try again.');
    } finally {
      setIsProcessing(false);
      setSelectedTier(null);
    }
  };

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-6">Subscription Tiers</h2>
      {tiers.map((tier) => (
        <div
          key={tier.id}
          className={`bg-surface rounded-xl p-6 border transition-smooth ${
            tier.popular
              ? 'border-primary shadow-card'
              : 'border-gray-800 hover:border-gray-700'
          }`}
        >
          {tier.popular && (
            <div className="flex items-center gap-2 mb-4">
              <SparklesIcon className="w-5 h-5 text-primary" />
              <span className="text-sm font-semibold text-primary">Most Popular</span>
            </div>
          )}

          <h3 className="text-xl font-bold mb-2">{tier.name}</h3>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-3xl font-bold text-primary">{tier.price}</span>
            <span className="text-sm text-textSecondary">USDT / {tier.period}</span>
          </div>

          <ul className="space-y-3 mb-6">
            {tier.features.map((feature, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm">
                <CheckIcon className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                <span className="text-textSecondary">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => handleSubscribe(tier)}
            disabled={isProcessing && selectedTier === tier.id}
            className={`w-full py-3 rounded-lg font-semibold transition-smooth ${
              tier.popular
                ? 'bg-primary text-bg hover:bg-accent'
                : 'bg-gray-800 text-textPrimary hover:bg-gray-700'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {isProcessing && selectedTier === tier.id ? 'Processing...' : 'Subscribe Now'}
          </button>
        </div>
      ))}
    </div>
  );
}
