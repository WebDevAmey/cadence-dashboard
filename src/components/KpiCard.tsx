import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { AnimatedNumber } from './AnimatedNumber';
import { cn, formatCurrency, formatPercent } from '../lib/utils';

interface Props {
  label: string;
  value: number;
  delta: number;
  formatter?: (n: number) => string;
  prefix?: string;
  suffix?: string;
  sparkline?: number[];
  index: number;
}

export function KpiCard({ label, value, delta, formatter, prefix, suffix, sparkline, index }: Props) {
  const fmt = formatter || formatCurrency;
  const positive = delta >= 0;
  const neutral = delta === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.3, ease: 'easeOut' }}
      className="relative bg-surface-1 border border-border rounded-panel shadow-panel p-4 md:p-5 overflow-hidden"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-[11px] font-medium uppercase tracking-widest text-text-3">{label}</span>
        <div className="relative">
          <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
        </div>
      </div>

      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-[32px] md:text-[40px] font-display font-semibold tracking-tight leading-none text-text-1 tabular-nums">
          {prefix}
          <AnimatedNumber value={value} formatter={fmt} />
          {suffix}
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <span
          className={cn(
            'inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[11px] font-medium',
            neutral
              ? 'bg-text-3/10 text-text-3'
              : positive
              ? 'bg-pos/10 text-pos'
              : 'bg-neg/10 text-neg'
          )}
        >
          {neutral ? <Minus className="w-3 h-3" /> : positive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {formatPercent(delta)}
        </span>
        <span className="text-[11px] text-text-3">vs previous period</span>
      </div>

      {sparkline && sparkline.length > 0 && (
        <div className="mt-4 h-8 w-full">
          <svg viewBox={`0 0 ${sparkline.length} 20`} preserveAspectRatio="none" className="w-full h-full">
            <polyline
              fill="none"
              stroke={positive ? '#45D69A' : '#FF6470'}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              points={sparkline.map((v, i) => `${i},${20 - (v / Math.max(...sparkline)) * 18}`).join(' ')}
            />
          </svg>
        </div>
      )}
    </motion.div>
  );
}
