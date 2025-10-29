'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';
import { SparklesIcon, ChartBarIcon, UserGroupIcon } from '@heroicons/react/24/solid';

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <SparklesIcon className="w-8 h-8 text-primary group-hover:scale-110 transition-smooth" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              SignalSpark
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/providers" className="flex items-center gap-2 text-textSecondary hover:text-primary transition-smooth">
              <UserGroupIcon className="w-5 h-5" />
              <span>Providers</span>
            </Link>
            <Link href="/signals" className="flex items-center gap-2 text-textSecondary hover:text-primary transition-smooth">
              <ChartBarIcon className="w-5 h-5" />
              <span>Signals</span>
            </Link>
            <Link href="/become-provider" className="px-6 py-2 bg-primary text-bg font-semibold rounded-lg hover:bg-accent transition-smooth">
              Become a Provider
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}
