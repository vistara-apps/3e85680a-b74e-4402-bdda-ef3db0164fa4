export interface SignalProvider {
  address: string;
  name: string;
  description: string;
  profilePicture: string;
  creationTimestamp: number;
  totalSubscribers: number;
  activeSubscriptions: number;
  totalSignalsProvided: number;
  avgWinRate: number;
  portfolioROI: number;
  reputationScore: number;
}

export interface SubscriptionTier {
  tierId: string;
  providerAddress: string;
  tierName: string;
  description: string;
  pricePerPeriod: string;
  periodDuration: number;
  featuresIncluded: string[];
  isActive: boolean;
}

export interface TradingSignal {
  signalId: string;
  providerAddress: string;
  title: string;
  contentHash: string;
  generationTimestamp: number;
  targetAsset: string;
  direction: 'buy' | 'sell';
  entryPriceRange: [string, string];
  takeProfitTargets: string[];
  stopLoss: string;
  outcome: 'pending' | 'win' | 'loss' | 'neutral';
  outcomeResolvedTimestamp?: number;
  actualOutcomePrice?: string;
  associatedTierIds: string[];
  isMicropayEnabled: boolean;
  micropayPrice?: string;
}

export interface UserSubscription {
  subscriptionId: string;
  userAddress: string;
  providerAddress: string;
  tierId: string;
  startTimestamp: number;
  endTimestamp: number;
  isActive: boolean;
  paymentCurrency: string;
}

export interface UserSignalAccess {
  accessId: string;
  userAddress: string;
  signalId: string;
  accessTimestamp: number;
  paymentAmount?: string;
  paymentCurrency?: string;
  isMicropay: boolean;
}
