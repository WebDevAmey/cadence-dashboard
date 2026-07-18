import { SignalsFeed } from '../components/SignalsFeed';
import { signals } from '../lib/data';
import { useState } from 'react';

export function Signals() {
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const filtered = typeFilter === 'all' ? signals : signals.filter(s => s.type === typeFilter);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {['all', 'signup', 'upgrade', 'downgrade', 'churn', 'renewal', 'expansion', 'contraction'].map(t => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-3 py-1.5 rounded-control text-[11px] font-medium capitalize transition-colors ${
              typeFilter === t ? 'bg-accent/10 text-accent' : 'bg-surface-2 text-text-3 hover:text-text-2'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <SignalsFeed signals={filtered} />
    </div>
  );
}
