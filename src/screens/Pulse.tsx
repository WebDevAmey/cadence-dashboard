import { useState } from 'react';
import { KpiCard } from '../components/KpiCard';
import { RevenueChart } from '../components/RevenueChart';
import { AccountTable } from '../components/AccountTable';
import { SignalsFeed } from '../components/SignalsFeed';
import { PlanMix } from '../components/PlanMix';
import { CohortHeatmap } from '../components/CohortHeatmap';
import { DetailDrawer } from '../components/DetailDrawer';
import { getFilteredSeries, getKpis, accounts, signals } from '../lib/data';
import type { Account, DateRange } from '../types';

interface Props {
  dateRange: DateRange;
}

export function Pulse({ dateRange }: Props) {
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null);
  const series = getFilteredSeries(dateRange);
  const kpis = getKpis(dateRange);

  const sparkline = (key: keyof typeof series[0]) => series.slice(-20).map(d => d[key] as number);

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <KpiCard label="MRR" value={kpis.mrr} delta={kpis.mrrDelta} sparkline={sparkline('totalMrr')} index={0} />
        <KpiCard label="Net Revenue Retention" value={kpis.nrr} delta={kpis.nrrDelta} formatter={(n) => `${n.toFixed(1)}%`} suffix="%" sparkline={sparkline('netMrr')} index={1} />
        <KpiCard label="Active Accounts" value={kpis.accounts} delta={kpis.accountsDelta} formatter={(n) => n.toString()} sparkline={sparkline('accounts')} index={2} />
        <KpiCard label="Logo Churn" value={kpis.churnRate} delta={kpis.churnDelta} formatter={(n) => `${n.toFixed(2)}%`} suffix="%" index={3} />
      </div>

      <RevenueChart data={series} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="lg:col-span-2">
          <AccountTable accounts={accounts} onSelect={setSelectedAccount} />
        </div>
        <div className="flex flex-col gap-4">
          <SignalsFeed signals={signals.slice(0, 8)} />
          <PlanMix />
        </div>
      </div>

      <CohortHeatmap />

      <DetailDrawer account={selectedAccount} onClose={() => setSelectedAccount(null)} />
    </div>
  );
}
