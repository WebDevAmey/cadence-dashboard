import { CohortHeatmap } from '../components/CohortHeatmap';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { cohorts as cohortData } from '../lib/data';

export function Cohorts() {
  const retentionCurves = cohortData.slice(0, 6).map(c => ({
    name: c.cohort,
    data: c.months.filter((m): m is number => m !== null),
  }));

  const curveData = Array.from({ length: 12 }, (_, i) => {
    const point: Record<string, number | string> = { month: `${i + 1}m` };
    retentionCurves.forEach(c => {
      if (i < c.data.length) point[c.name] = c.data[i];
    });
    return point;
  });

  const colors = ['#B7F04A', '#45D69A', '#FFC24B', '#FF6470', '#6B6F76', '#A4A8AE'];

  return (
    <div className="space-y-6">
      <CohortHeatmap />
      <div className="bg-surface-1 border border-border rounded-panel shadow-panel p-5">
        <h2 className="text-sm font-semibold text-text-1 mb-4">Retention curves</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={curveData}>
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#6B6F76' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#6B6F76' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={v => `${v}%`} />
              <Tooltip contentStyle={{ backgroundColor: '#171A1F', border: '1px solid rgba(255,255,255,0.07)', borderRadius: '10px', fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              {retentionCurves.map((c, i) => (
                <Line key={c.name} type="monotone" dataKey={c.name} stroke={colors[i]} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
