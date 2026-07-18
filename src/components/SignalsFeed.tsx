import { motion } from 'framer-motion';
import {
  UserPlus,
  ArrowUpCircle,
  ArrowDownCircle,
  AlertCircle,
  RefreshCw,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';
import { cn, formatCurrency, relativeTime } from '../lib/utils';
import type { Signal } from '../types';

interface Props {
  signals: Signal[];
}

const iconMap = {
  signup: UserPlus,
  upgrade: ArrowUpCircle,
  downgrade: ArrowDownCircle,
  churn: AlertCircle,
  renewal: RefreshCw,
  expansion: TrendingUp,
  contraction: TrendingDown,
};

const colorMap = {
  signup: 'text-pos',
  upgrade: 'text-pos',
  downgrade: 'text-warn',
  churn: 'text-neg',
  renewal: 'text-text-2',
  expansion: 'text-pos',
  contraction: 'text-warn',
};

export function SignalsFeed({ signals }: Props) {
  return (
    <div className="bg-surface-1 border border-border rounded-panel shadow-panel overflow-hidden flex flex-col flex-1 min-h-0">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-text-1">Signals</h2>
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
        </div>
        <span className="text-[11px] text-text-3">Live</span>
      </div>
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {signals.map((s, i) => {
          const Icon = iconMap[s.type];
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04, duration: 0.25 }}
              className="flex items-start gap-2.5 p-2 rounded-control hover:bg-surface-2/40 transition-colors"
            >
              <div className={cn('mt-0.5', colorMap[s.type])}>
                <Icon className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-text-1 truncate">{s.account}</span>
                  <span className={cn(
                    'text-xs font-mono font-medium tabular-nums shrink-0',
                    s.amount > 0 ? 'text-pos' : s.amount < 0 ? 'text-neg' : 'text-text-3'
                  )}>
                    {s.amount > 0 ? '+' : ''}{formatCurrency(s.amount)} MRR
                  </span>
                </div>
                <p className="text-[11px] text-text-3 mt-0.5 leading-relaxed">{s.message}</p>
                <span className="text-[10px] text-text-3 font-mono mt-1 block">{relativeTime(s.timestamp)}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
