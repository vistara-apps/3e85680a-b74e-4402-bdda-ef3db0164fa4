'use client';

import { useState } from 'react';
import { useAccount } from 'wagmi';
import { UserIcon, DocumentTextIcon, PhotoIcon } from '@heroicons/react/24/solid';

export function BecomeProviderForm() {
  const { address, isConnected } = useAccount();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    profilePicture: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }

    setIsSubmitting(true);
    try {
      // Here you would interact with your smart contract
      console.log('Registering provider:', { ...formData, address });
      await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate transaction
      alert('Successfully registered as a provider!');
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Registration failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-surface rounded-xl p-8 border border-gray-800 shadow-depth">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="flex items-center gap-2 text-sm font-semibold mb-2">
            <UserIcon className="w-5 h-5 text-primary" />
            Provider Name
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg focus:border-primary focus:outline-none transition-smooth text-textPrimary"
            placeholder="Enter your provider name"
            required
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-semibold mb-2">
            <DocumentTextIcon className="w-5 h-5 text-primary" />
            Description
          </label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg focus:border-primary focus:outline-none transition-smooth text-textPrimary h-32 resize-none"
            placeholder="Describe your trading expertise and strategy"
            required
          />
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-semibold mb-2">
            <PhotoIcon className="w-5 h-5 text-primary" />
            Profile Picture URL
          </label>
          <input
            type="url"
            value={formData.profilePicture}
            onChange={(e) => setFormData({ ...formData, profilePicture: e.target.value })}
            className="w-full px-4 py-3 bg-bg border border-gray-700 rounded-lg focus:border-primary focus:outline-none transition-smooth text-textPrimary"
            placeholder="https://example.com/image.jpg or IPFS hash"
            required
          />
        </div>

        {isConnected && (
          <div className="bg-bg rounded-lg p-4 border border-gray-700">
            <div className="text-sm text-textSecondary mb-1">Connected Wallet</div>
            <div className="font-mono text-primary">{address}</div>
          </div>
        )}

        <button
          type="submit"
          disabled={!isConnected || isSubmitting}
          className="w-full py-4 bg-primary text-bg font-bold rounded-lg hover:bg-accent transition-smooth disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Registering...' : 'Register as Provider'}
        </button>

        {!isConnected && (
          <p className="text-center text-sm text-danger">
            Please connect your wallet to register as a provider
          </p>
        )}
      </form>
    </div>
  );
}
