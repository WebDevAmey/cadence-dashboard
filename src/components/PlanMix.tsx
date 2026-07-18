import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { accounts } from '../lib/data';

const planCounts = [
  { name: 'Starter', value: accounts.filter(a => a.plan === 'Starter').length, color: '#6B6F76' },
  { name: 'Growth', value: accounts.filter(a => a.plan === 'Growth').length, color: '#FFC24B' },
  { name: 'Scale', value: accounts.filter(a => a.plan === 'Scale').length, color: '#45D69A' },
  { name: 'Enterprise', value: accounts.filter(a => a.plan === 'Enterprise').length, color: '#B7F04A' },
];

export function PlanMix() {
  return (
    <div className="bg-surface-1 border border-border rounded-panel shadow-panel p-4">
      <h3 className="text-[11px] font-medium uppercase tracking-widest text-text-3 mb-3">Plan mix</h3>
      <div className="h-32 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={planCounts} innerRadius="60%" outerRadius="90%" paddingAngle={3} dataKey="value">
              {planCounts.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#171A1F',
                border: '1px solid rgba(255,255,255,0.07)',
                borderRadius: '10px',
                fontSize: 12,
                color: '#F4F5F6',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        {planCounts.map(p => (
          <div key={p.name} className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: p.color }} />
            <span className="text-[10px] text-text-3">{p.name} ({p.value})</span>
          </div>
        ))}
      </div>
    </div>
  );
}
