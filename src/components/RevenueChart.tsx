import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Line,
} from 'recharts';
import { formatCurrency } from '../lib/utils';
import type { TimePoint } from '../types';

interface Props {
  data: TimePoint[];
}

export function RevenueChart({ data }: Props) {
  const chartData = useMemo(() => {
    return data.map((d) => ({
      ...d,
      dateLabel: new Date(d.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    }));
  }, [data]);

  return (
    <div className="bg-surface-1 border border-border rounded-panel shadow-panel p-4 md:p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-text-1">Revenue movement</h2>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-pos" />New</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-accent" />Expansion</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-warn" />Contraction</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-sm bg-neg" />Churn</span>
        </div>
      </div>
      <div className="h-64 md:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="newGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#45D69A" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#45D69A" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B7F04A" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#B7F04A" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="dateLabel"
              tick={{ fill: '#6B6F76', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
              minTickGap={24}
            />
            <YAxis
              tick={{ fill: '#6B6F76', fontSize: 11, fontFamily: 'IBM Plex Mono' }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => formatCurrency(v)}
              width={60}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#171A1F',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '10px',
                fontSize: 12,
                color: '#F4F5F6',
              }}
              itemStyle={{ fontFamily: 'IBM Plex Mono', fontSize: 11 }}
              formatter={(value: number) => formatCurrency(value)}
            />
            <Area type="monotone" dataKey="newMrr" stackId="1" stroke="#45D69A" fill="url(#newGrad)" strokeWidth={1.5} />
            <Area type="monotone" dataKey="expansion" stackId="1" stroke="#B7F04A" fill="url(#expGrad)" strokeWidth={1.5} />
            <Area type="monotone" dataKey="contraction" stackId="1" stroke="#FFC24B" fill="rgba(255,194,75,0.1)" strokeWidth={1.5} />
            <Area type="monotone" dataKey="churn" stackId="1" stroke="#FF6470" fill="rgba(255,100,112,0.1)" strokeWidth={1.5} />
            <Line type="monotone" dataKey="netMrr" stroke="#F4F5F6" strokeWidth={2} dot={false} strokeDasharray="4 4" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
