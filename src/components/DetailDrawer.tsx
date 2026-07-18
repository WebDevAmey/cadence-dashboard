import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Calendar, DollarSign } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { cn, formatCurrency } from '../lib/utils';
import type { Account } from '../types';

interface Props {
  account: Account | null;
  onClose: () => void;
}

export function DetailDrawer({ account, onClose }: Props) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (account) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [account, onClose]);

  if (!account) return null;

  const trendData = Array.from({ length: 7 }, (_, i) => ({
    day: `D-${6 - i}`,
    mrr: account.mrr + (Math.random() - 0.5) * 2000,
  }));

  return (
    <AnimatePresence>
      {account && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-surface-1 border-l border-border z-50 overflow-y-auto"
          >
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div>
                <h2 className="text-lg font-display font-semibold text-text-1">{account.name}</h2>
                <span className={cn(
                  'inline-block mt-1 px-2 py-0.5 rounded text-[11px] font-medium',
                  account.plan === 'Enterprise' ? 'bg-accent/10 text-accent' :
                  account.plan === 'Scale' ? 'bg-pos/10 text-pos' :
                  account.plan === 'Growth' ? 'bg-warn/10 text-warn' :
                  'bg-text-3/10 text-text-3'
                )}>{account.plan}</span>
              </div>
              <button onClick={onClose} className="p-1.5 rounded-control hover:bg-surface-2 text-text-3 hover:text-text-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-surface-2/50 rounded-control p-3 border border-border">
                  <div className="flex items-center gap-1.5 text-text-3 mb-1">
                    <DollarSign className="w-3.5 h-3.5" />
                    <span className="text-[11px] uppercase tracking-wider">MRR</span>
                  </div>
                  <span className="text-xl font-display font-semibold text-text-1 tabular-nums">{formatCurrency(account.mrr)}</span>
                </div>
                <div className="bg-surface-2/50 rounded-control p-3 border border-border">
                  <div className="flex items-center gap-1.5 text-text-3 mb-1">
                    <Users className="w-3.5 h-3.5" />
                    <span className="text-[11px] uppercase tracking-wider">Seats</span>
                  </div>
                  <span className="text-xl font-display font-semibold text-text-1 tabular-nums">{account.seats}</span>
                </div>
                <div className="bg-surface-2/50 rounded-control p-3 border border-border">
                  <div className="flex items-center gap-1.5 text-text-3 mb-1">
                    <Calendar className="w-3.5 h-3.5" />
                    <span className="text-[11px] uppercase tracking-wider">ARR</span>
                  </div>
                  <span className="text-xl font-display font-semibold text-text-1 tabular-nums">{formatCurrency(account.arr)}</span>
                </div>
                <div className="bg-surface-2/50 rounded-control p-3 border border-border">
                  <div className="flex items-center gap-1.5 text-text-3 mb-1">
                    <span className="text-[11px] uppercase tracking-wider">Health</span>
                  </div>
                  <span className={cn(
                    'text-xl font-display font-semibold tabular-nums',
                    account.healthScore >= 80 ? 'text-pos' : account.healthScore >= 60 ? 'text-warn' : 'text-neg'
                  )}>{account.healthScore}</span>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-text-1 mb-3">MRR trend</h3>
                <div className="h-40 bg-surface-2/30 rounded-control border border-border p-3">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={trendData}>
                      <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#6B6F76' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 10, fill: '#6B6F76' }} axisLine={false} tickLine={false} tickFormatter={v => formatCurrency(v)} width={50} />
                      <Tooltip contentStyle={{ backgroundColor: '#171A1F', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', fontSize: 12 }} />
                      <Line type="monotone" dataKey="mrr" stroke="#B7F04A" strokeWidth={2} dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] text-text-3 uppercase tracking-wider">Churn risk</span>
                    <span className="text-[11px] font-mono text-neg">{(account.churnRisk * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-2 rounded-full overflow-hidden">
                    <div className="h-full bg-neg rounded-full" style={{ width: `${account.churnRisk * 100}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] text-text-3 uppercase tracking-wider">Expansion potential</span>
                    <span className="text-[11px] font-mono text-pos">{(account.expansionPotential * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-surface-2 rounded-full overflow-hidden">
                    <div className="h-full bg-pos rounded-full" style={{ width: `${account.expansionPotential * 100}%` }} />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-border">
                <p className="text-[11px] text-text-3">Customer since {new Date(account.joined).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
