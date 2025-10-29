# SignalSpark - Decentralized Trading Signals Platform

SignalSpark is a decentralized application built on Binance Smart Chain (BSC) that connects trading signal providers with users through verifiable on-chain performance tracking and flexible payment options.

## Features

- **Immutable Reputation System**: On-chain verification of signal provider performance
- **Flexible Payments**: Subscribe to tiers or purchase individual signals
- **B402 Gasless Payments**: Zero gas fees for users on BSC
- **Transparent Performance**: Real-time tracking of win rates, ROI, and signal outcomes
- **Provider Monetization**: Multiple revenue streams through subscriptions and micropayments

## Tech Stack

- Next.js 15+ with App Router
- React 19+
- RainbowKit for wallet connection
- Wagmi v2 + Viem v2 for blockchain interactions
- Ethers.js v6 for smart contract integration
- B402 for gasless USDT payments on BSC
- Tailwind CSS for styling
- Recharts for performance visualization

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## B402 Gasless Payments

SignalSpark uses B402 to enable gasless USDT payments on BSC. Users can:
- Subscribe to provider tiers without paying gas fees
- Purchase individual signals with micropayments
- All gas costs are covered by the B402 facilitator

## Smart Contract Integration

The app is designed to work with BSC smart contracts that manage:
- Provider registration and profiles
- Subscription tier creation
- Signal publishing and outcome resolution
- Payment processing and revenue distribution

## Network Configuration

- **Mainnet**: BSC (Chain ID: 56)
- **Testnet**: BSC Testnet (Chain ID: 97)
- **RPC**: https://bsc-dataseed1.binance.org

## License

MIT
