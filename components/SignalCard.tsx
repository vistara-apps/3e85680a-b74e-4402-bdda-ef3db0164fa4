'use client';

import { ArrowUpIcon, ArrowDownIcon, ClockIcon, CheckCircleIcon, CurrencyDollarIcon } from '@heroicons/react/24/solid';
import { useB402Payment } from '@/hooks/useB402Payment';
import { useState } from 'react';

interface Signal {
  id: string;
  provider: string;
  providerAddress: string;
  title: string;
  asset: string;
  direction: 'buy' | 'sell';
  entryPrice: string;
  takeProfit: string[];
  stopLoss: string;
  timestamp: number;
  outcome: 'pending' | 'win' | 'loss';
  micropayPrice: string;
  tier: string;
}

export function SignalCard({ signal }: { signal: Signal }) {
  const [isPurchased, setIsPurchased] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { pay } = useB402Payment();

  const handlePurchase = async () => {
    setIsProcessing(true);
    try {
      await pay({
        amount: signal.micropayPrice,
        recipientAddress: signal.providerAddress,
      });
      setIsPurchased(true);
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const getOutcomeColor = () => {
    switch (signal.outcome) {
      case 'win': return 'text-success';
      case 'loss': return 'text-danger';
      default: return 'text-textSecondary';
    }
  };

  const getOutcomeIcon = () => {
    switch (signal.outcome) {
      case 'win': return <CheckCircleIcon className="w-5 h-5 text-success" />;
      case 'loss': return <CheckCircleIcon className="w-5 h-5 text-danger" />;
      default: return <ClockIcon className="w-5 h-5 text-textSecondary" />;
    }
  };

  return (
    <div className="bg-surface rounded-xl p-6 border border-gray-800 hover:border-primary/50 transition-smooth shadow-depth">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
              signal.direction === 'buy' ? 'bg-success/10 text-success' : 'bg-danger/10 text-danger'
            }`}>
              {signal.direction === 'buy' ? (
                <ArrowUpIcon className="w-3 h-3 inline mr-1" />
              ) : (
                <ArrowDownIcon className="w-3 h-3 inline mr-1" />
              )}
              {signal.direction.toUpperCase()}
            </span>
            <span className="text-xs text-textSecondary">{signal.tier}</span>
          </div>
          <h3 className="text-lg font-bold mb-1">{signal.title}</h3>
          <p className="text-sm text-textSecondary">by {signal.provider}</p>
        </div>
        <div className="flex items-center gap-2">
          {getOutcomeIcon()}
        </div>
      </div>

      <div className="bg-bg rounded-lg p-4 mb-4">
        <div className="grid grid-cols-2 gap-4 mb-3">
          <div>
            <div className="text-xs text-textSecondary mb-1">Asset</div>
            <div className="font-semibold">{signal.asset}</div>
          </div>
          <div>
            <div className="text-xs text-textSecondary mb-1">Entry</div>
            <div className="font-semibold">{signal.entryPrice}</div>
          </div>
        </div>

        {isPurchased ? (
          <>
            <div className="mb-3">
              <div className="text-xs text-textSecondary mb-1">Take Profit Targets</div>
              <div className="flex gap-2">
                {signal.takeProfit.map((tp, idx) => (
                  <span key={idx} className="text-sm font-semibold text-success">
                    {tp}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs text-textSecondary mb-1">Stop Loss</div>
              <div className="font-semibold text-danger">{signal.stopLoss}</div>
            </div>
          </>
        ) : (
          <div className="text-center py-4 border-t border-gray-800">
            <p className="text-sm text-textSecondary mb-3">
              Purchase to view full signal details
            </p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-textSecondary">
          {new Date(signal.timestamp).toLocaleString()}
        </div>
        {!isPurchased && (
          <button
            onClick={handlePurchase}
            disabled={isProcessing}
            className="px-4 py-2 bg-primary text-bg font-semibold rounded-lg hover:bg-accent transition-smooth flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <CurrencyDollarIcon className="w-4 h-4" />
            {isProcessing ? 'Processing...' : `${signal.micropayPrice} USDT`}
          </button>
        )}
        {isPurchased && (
          <span className="px-4 py-2 bg-success/10 text-success font-semibold rounded-lg flex items-center gap-2">
            <CheckCircleIcon className="w-4 h-4" />
            Purchased
          </span>
        )}
      </div>
    </div>
  );
}
