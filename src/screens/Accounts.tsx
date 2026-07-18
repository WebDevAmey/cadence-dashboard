import { useState } from 'react';
import { AccountTable } from '../components/AccountTable';
import { DetailDrawer } from '../components/DetailDrawer';
import { accounts } from '../lib/data';
import type { Account } from '../types';

export function Accounts() {
  const [selected, setSelected] = useState<Account | null>(null);
  const [filter, setFilter] = useState('');
  const [planFilter, setPlanFilter] = useState<string>('all');

  const filtered = accounts.filter(a => {
    const matchesSearch = a.name.toLowerCase().includes(filter.toLowerCase());
    const matchesPlan = planFilter === 'all' || a.plan === planFilter;
    return matchesSearch && matchesPlan;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="Search accounts..."
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="px-3 py-2 bg-surface-1 border border-border rounded-control text-sm text-text-1 placeholder:text-text-3 outline-none focus:ring-2 focus:ring-accent/50 w-64"
        />
        <select
          value={planFilter}
          onChange={e => setPlanFilter(e.target.value)}
          className="px-3 py-2 bg-surface-1 border border-border rounded-control text-sm text-text-1 outline-none"
        >
          <option value="all">All plans</option>
          <option value="Starter">Starter</option>
          <option value="Growth">Growth</option>
          <option value="Scale">Scale</option>
          <option value="Enterprise">Enterprise</option>
        </select>
      </div>
      <AccountTable accounts={filtered} onSelect={setSelected} />
      <DetailDrawer account={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
