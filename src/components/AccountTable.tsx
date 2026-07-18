import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';
import { cn, formatCurrency, relativeTime } from '../lib/utils';
import type { Account } from '../types';

interface Props {
  accounts: Account[];
  onSelect: (a: Account) => void;
}

type SortKey = 'name' | 'plan' | 'mrr' | 'healthScore' | 'lastActive';
type SortDir = 'asc' | 'desc';

export function AccountTable({ accounts, onSelect }: Props) {
  const [sort, setSort] = useState<{ key: SortKey; dir: SortDir }>({ key: 'mrr', dir: 'desc' });

  const sorted = [...accounts].sort((a, b) => {
    const dir = sort.dir === 'asc' ? 1 : -1;
    if (sort.key === 'mrr') return (a.mrr - b.mrr) * dir;
    if (sort.key === 'healthScore') return (a.healthScore - b.healthScore) * dir;
    if (sort.key === 'name') return a.name.localeCompare(b.name) * dir;
    if (sort.key === 'plan') return a.plan.localeCompare(b.plan) * dir;
    if (sort.key === 'lastActive') return new Date(a.lastActive).getTime() - new Date(b.lastActive).getTime() * dir;
    return 0;
  });

  const toggle = (key: SortKey) => {
    setSort((s) => ({ key, dir: s.key === key && s.dir === 'desc' ? 'asc' : 'desc' }));
  };

  const SortIcon = ({ k }: { k: SortKey }) => {
    if (sort.key !== k) return <ArrowUpDown className="w-3 h-3 text-text-3" />;
    return sort.dir === 'desc' ? <ArrowDown className="w-3 h-3 text-accent" /> : <ArrowUp className="w-3 h-3 text-accent" />;
  };

  return (
    <div className="bg-surface-1 border border-border rounded-panel shadow-panel overflow-hidden">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <h2 className="text-sm font-semibold text-text-1">Account health</h2>
        <span className="text-[11px] text-text-3">{accounts.length} accounts</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border">
              {[
                { key: 'name' as SortKey, label: 'Account' },
                { key: 'plan' as SortKey, label: 'Plan' },
                { key: 'mrr' as SortKey, label: 'MRR' },
                { key: 'healthScore' as SortKey, label: 'Health' },
                { key: 'lastActive' as SortKey, label: 'Last active' },
              ].map((col) => (
                <th key={col.key} className="px-4 py-2.5">
                  <button
                    onClick={() => toggle(col.key)}
                    className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-text-3 hover:text-text-2 transition-colors"
                  >
                    {col.label}
                    <SortIcon k={col.key} />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sorted.map((a, i) => (
              <motion.tr
                key={a.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => onSelect(a)}
                className="border-b border-border/50 hover:bg-surface-2/40 cursor-pointer transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className={cn(
                      'w-2 h-2 rounded-full',
                      a.health === 'healthy' ? 'bg-pos' : a.health === 'watch' ? 'bg-warn' : 'bg-neg'
                    )} />
                    <span className="text-sm font-medium text-text-1">{a.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={cn(
                    'px-1.5 py-0.5 rounded text-[11px] font-medium',
                    a.plan === 'Enterprise' ? 'bg-accent/10 text-accent' :
                    a.plan === 'Scale' ? 'bg-pos/10 text-pos' :
                    a.plan === 'Growth' ? 'bg-warn/10 text-warn' :
                    'bg-text-3/10 text-text-3'
                  )}>
                    {a.plan}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-mono text-text-1 tabular-nums">{formatCurrency(a.mrr)}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-surface-2 rounded-full overflow-hidden">
                      <div
                        className={cn(
                          'h-full rounded-full',
                          a.healthScore >= 80 ? 'bg-pos' : a.healthScore >= 60 ? 'bg-warn' : 'bg-neg'
                        )}
                        style={{ width: `${a.healthScore}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-text-3">{a.healthScore}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-[11px] text-text-3 font-mono">{relativeTime(a.lastActive)}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
