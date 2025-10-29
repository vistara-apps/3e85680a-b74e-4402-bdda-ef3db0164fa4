'use client';

import { Header } from '@/components/Header';
import { BecomeProviderForm } from '@/components/BecomeProviderForm';

export default function BecomeProviderPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <div className="max-w-4xl mx-auto px-6 py-xl">
        <div className="text-center mb-xl">
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Become a Signal Provider
          </h1>
          <p className="text-xl text-textSecondary">
            Share your trading expertise and build a verifiable on-chain reputation
          </p>
        </div>
        <BecomeProviderForm />
      </div>
    </div>
  );
}
