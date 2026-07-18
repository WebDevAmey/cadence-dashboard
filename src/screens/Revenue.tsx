import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getFilteredSeries } from '../lib/data';
import { formatCurrency } from '../lib/utils';
import type { DateRange } from '../types';

interface Props { dateRange: DateRange; }

export function Revenue({ dateRange }: Props) {
  const data = getFilteredSeries(dateRange);
  return (
    <div className="space-y-6">
      <div className="bg-surface-1 border border-border rounded-panel shadow-panel p-5">
        <h2 className="text-sm font-semibold text-text-1 mb-4">MRR Waterfall</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#6B6F76' }} tickFormatter={(v) => new Date(v).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6B6F76' }} tickFormatter={formatCurrency} axisLine={false} tickLine={false} width={60} />
              <Tooltip contentStyle={{ backgroundColor: '#171A1F', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', fontSize: 12 }} />
              <Bar dataKey="newMrr" fill="#45D69A" radius={[2, 2, 0, 0]} />
              <Bar dataKey="expansion" fill="#B7F04A" radius={[2, 2, 0, 0]} />
              <Bar dataKey="contraction" fill="#FFC24B" radius={[2, 2, 0, 0]} />
              <Bar dataKey="churn" fill="#FF6470" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
