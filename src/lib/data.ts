import type { Account, Signal, TimePoint, CohortRow } from '../types';
import { seededRandom } from './utils';

const rand = seededRandom(42);

function r(min: number, max: number) {
  return Math.floor(rand() * (max - min + 1)) + min;
}

function rf(min: number, max: number) {
  return rand() * (max - min) + min;
}

export const accounts: Account[] = [
  { id: 'a1', name: 'Kestrel', plan: 'Enterprise', mrr: 12400, health: 'healthy', healthScore: 94, lastActive: '2026-07-18T14:32:00Z', arr: 148800, seats: 45, joined: '2023-02-15', churnRisk: 0.02, expansionPotential: 0.15 },
  { id: 'a2', name: 'Baseplate', plan: 'Scale', mrr: 6800, health: 'healthy', healthScore: 91, lastActive: '2026-07-18T12:10:00Z', arr: 81600, seats: 28, joined: '2023-06-01', churnRisk: 0.03, expansionPotential: 0.22 },
  { id: 'a3', name: 'Foglamp', plan: 'Growth', mrr: 3200, health: 'watch', healthScore: 72, lastActive: '2026-07-17T09:45:00Z', arr: 38400, seats: 14, joined: '2024-01-20', churnRisk: 0.18, expansionPotential: 0.08 },
  { id: 'a4', name: 'Tidewater Co', plan: 'Enterprise', mrr: 15600, health: 'healthy', healthScore: 96, lastActive: '2026-07-18T16:00:00Z', arr: 187200, seats: 52, joined: '2022-11-08', churnRisk: 0.01, expansionPotential: 0.12 },
  { id: 'a5', name: 'Ironwood', plan: 'Scale', mrr: 5400, health: 'healthy', healthScore: 88, lastActive: '2026-07-18T11:20:00Z', arr: 64800, seats: 22, joined: '2023-09-12', churnRisk: 0.05, expansionPotential: 0.18 },
  { id: 'a6', name: 'Northaven', plan: 'Starter', mrr: 800, health: 'at-risk', healthScore: 48, lastActive: '2026-07-10T08:15:00Z', arr: 9600, seats: 4, joined: '2025-01-05', churnRisk: 0.42, expansionPotential: 0.05 },
  { id: 'a7', name: 'Sablefox', plan: 'Growth', mrr: 2800, health: 'healthy', healthScore: 85, lastActive: '2026-07-18T13:45:00Z', arr: 33600, seats: 12, joined: '2024-03-18', churnRisk: 0.06, expansionPotential: 0.25 },
  { id: 'a8', name: 'Quill Labs', plan: 'Scale', mrr: 7200, health: 'watch', healthScore: 68, lastActive: '2026-07-16T17:30:00Z', arr: 86400, seats: 30, joined: '2023-04-22', churnRisk: 0.22, expansionPotential: 0.10 },
  { id: 'a9', name: 'Driftline', plan: 'Starter', mrr: 600, health: 'healthy', healthScore: 82, lastActive: '2026-07-18T10:05:00Z', arr: 7200, seats: 3, joined: '2025-04-10', churnRisk: 0.08, expansionPotential: 0.30 },
  { id: 'a10', name: 'Cinderblock', plan: 'Enterprise', mrr: 18900, health: 'healthy', healthScore: 93, lastActive: '2026-07-18T15:10:00Z', arr: 226800, seats: 60, joined: '2022-08-30', churnRisk: 0.02, expansionPotential: 0.08 },
  { id: 'a11', name: 'Holloway', plan: 'Growth', mrr: 3500, health: 'watch', healthScore: 65, lastActive: '2026-07-14T11:00:00Z', arr: 42000, seats: 15, joined: '2024-02-28', churnRisk: 0.25, expansionPotential: 0.12 },
  { id: 'a12', name: 'Pinewood', plan: 'Scale', mrr: 6100, health: 'healthy', healthScore: 89, lastActive: '2026-07-18T09:30:00Z', arr: 73200, seats: 25, joined: '2023-07-15', churnRisk: 0.04, expansionPotential: 0.20 },
];

export const totalMrr = accounts.reduce((s, a) => s + a.mrr, 0);
export const totalAccounts = accounts.length;

function generateTimeSeries(): TimePoint[] {
  const points: TimePoint[] = [];
  const start = new Date('2025-07-18');
  let mrr = 42000;
  let accs = 6;
  for (let i = 0; i < 365; i++) {
    const date = new Date(start);
    date.setDate(date.getDate() + i);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const newMrr = isWeekend ? 0 : Math.floor(rf(200, 1200));
    const expansion = isWeekend ? 0 : Math.floor(rf(100, 800));
    const contraction = isWeekend ? 0 : Math.floor(rf(0, 400));
    const churn = isWeekend ? 0 : Math.floor(rf(0, 300));
    const net = newMrr + expansion - contraction - churn;
    mrr += net;
    if (newMrr > 600) accs += 1;
    if (churn > 150) accs -= 1;
    points.push({
      date: date.toISOString().split('T')[0],
      newMrr,
      expansion,
      contraction,
      churn,
      netMrr: net,
      totalMrr: mrr,
      accounts: accs,
    });
  }
  return points;
}

export const timeSeries = generateTimeSeries();

export const signals: Signal[] = [
  { id: 's1', type: 'expansion', account: 'Kestrel', accountId: 'a1', amount: 2400, timestamp: '2026-07-18T14:32:00Z', message: 'Added 8 seats on Enterprise plan' },
  { id: 's2', type: 'signup', account: 'Driftline', accountId: 'a9', amount: 600, timestamp: '2026-07-18T10:05:00Z', message: 'New Starter plan signup' },
  { id: 's3', type: 'downgrade', account: 'Quill Labs', accountId: 'a8', amount: -1200, timestamp: '2026-07-16T17:30:00Z', message: 'Downgraded from Enterprise to Scale' },
  { id: 's4', type: 'renewal', account: 'Tidewater Co', accountId: 'a4', amount: 15600, timestamp: '2026-07-15T09:00:00Z', message: 'Annual contract renewed' },
  { id: 's5', type: 'churn', account: 'Northaven', accountId: 'a6', amount: -800, timestamp: '2026-07-10T08:15:00Z', message: 'Cancelled Starter subscription' },
  { id: 's6', type: 'upgrade', account: 'Sablefox', accountId: 'a7', amount: 800, timestamp: '2026-07-08T11:20:00Z', message: 'Upgraded from Starter to Growth' },
  { id: 's7', type: 'expansion', account: 'Baseplate', accountId: 'a2', amount: 1200, timestamp: '2026-07-05T14:00:00Z', message: 'Added 5 seats and API tier' },
  { id: 's8', type: 'signup', account: 'Holloway', accountId: 'a11', amount: 3500, timestamp: '2026-07-01T10:00:00Z', message: 'New Growth plan signup' },
  { id: 's9', type: 'contraction', account: 'Foglamp', accountId: 'a3', amount: -400, timestamp: '2026-06-28T16:45:00Z', message: 'Removed 2 seats' },
  { id: 's10', type: 'renewal', account: 'Cinderblock', accountId: 'a10', amount: 18900, timestamp: '2026-06-25T08:30:00Z', message: 'Annual Enterprise renewal' },
  { id: 's11', type: 'upgrade', account: 'Ironwood', accountId: 'a5', amount: 1400, timestamp: '2026-06-20T13:15:00Z', message: 'Upgraded from Growth to Scale' },
  { id: 's12', type: 'signup', account: 'Pinewood', accountId: 'a12', amount: 6100, timestamp: '2026-06-15T09:00:00Z', message: 'New Scale plan signup' },
];

export const cohorts: CohortRow[] = [
  { cohort: 'Jan 2025', signed: 18, months: [100, 94, 89, 85, 82, 78, 76, 74, 72, 70, 69, 68] },
  { cohort: 'Feb 2025', signed: 22, months: [100, 95, 91, 87, 84, 81, 79, 77, 75, 73, 72, null] },
  { cohort: 'Mar 2025', signed: 15, months: [100, 93, 88, 84, 80, 77, 75, 73, 71, 69, null, null] },
  { cohort: 'Apr 2025', signed: 28, months: [100, 96, 92, 89, 86, 83, 81, 79, 77, null, null, null] },
  { cohort: 'May 2025', signed: 20, months: [100, 94, 90, 86, 83, 80, 78, 76, null, null, null, null] },
  { cohort: 'Jun 2025', signed: 25, months: [100, 95, 91, 88, 85, 82, 80, null, null, null, null, null] },
  { cohort: 'Jul 2025', signed: 30, months: [100, 96, 93, 90, 87, 84, null, null, null, null, null, null] },
  { cohort: 'Aug 2025', signed: 19, months: [100, 94, 90, 86, 83, null, null, null, null, null, null, null] },
  { cohort: 'Sep 2025', signed: 24, months: [100, 95, 91, 88, null, null, null, null, null, null, null, null] },
  { cohort: 'Oct 2025', signed: 17, months: [100, 93, 89, null, null, null, null, null, null, null, null, null] },
  { cohort: 'Nov 2025', signed: 21, months: [100, 94, null, null, null, null, null, null, null, null, null, null] },
  { cohort: 'Dec 2025', signed: 16, months: [100, null, null, null, null, null, null, null, null, null, null, null] },
];

export function getFilteredSeries(range: '7D' | '30D' | '90D' | '12M') {
  const days = { '7D': 7, '30D': 30, '90D': 90, '12M': 365 }[range];
  return timeSeries.slice(-days);
}

export function getKpis(range: '7D' | '30D' | '90D' | '12M') {
  const series = getFilteredSeries(range);
  const current = series[series.length - 1];
  const prev = series[0];
  const mrrDelta = ((current.totalMrr - prev.totalMrr) / prev.totalMrr) * 100;
  const nrr = 104.2 + rf(-2, 2);
  const nrrDelta = nrr - 102.5;
  const churnRate = (series.reduce((s, p) => s + p.churn, 0) / current.totalMrr) * 100;
  const prevChurn = 2.1;
  return {
    mrr: current.totalMrr,
    mrrDelta,
    nrr,
    nrrDelta,
    accounts: current.accounts,
    accountsDelta: current.accounts - prev.accounts,
    churnRate,
    churnDelta: churnRate - prevChurn,
  };
}
