export interface Account {
  id: string;
  name: string;
  plan: 'Starter' | 'Growth' | 'Scale' | 'Enterprise';
  mrr: number;
  health: 'healthy' | 'watch' | 'at-risk';
  healthScore: number;
  lastActive: string;
  arr: number;
  seats: number;
  joined: string;
  churnRisk: number;
  expansionPotential: number;
}

export interface Signal {
  id: string;
  type: 'signup' | 'upgrade' | 'downgrade' | 'churn' | 'renewal' | 'expansion' | 'contraction';
  account: string;
  accountId: string;
  amount: number;
  timestamp: string;
  message: string;
}

export interface TimePoint {
  date: string;
  newMrr: number;
  expansion: number;
  contraction: number;
  churn: number;
  netMrr: number;
  totalMrr: number;
  accounts: number;
}

export interface CohortRow {
  cohort: string;
  signed: number;
  months: (number | null)[];
}

export type DateRange = '7D' | '30D' | '90D' | '12M';

export type Screen = 'pulse' | 'revenue' | 'accounts' | 'cohorts' | 'signals' | 'reports' | 'settings';
