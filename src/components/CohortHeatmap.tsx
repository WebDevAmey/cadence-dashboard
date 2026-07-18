import { useState } from 'react';
import { motion } from 'framer-motion';
import { cohorts } from '../lib/data';

export function CohortHeatmap() {
  const [hovered, setHovered] = useState<{ row: number; col: number; value: number | null } | null>(null);

  const getColor = (value: number | null) => {
    if (value === null) return 'bg-surface-2/30';
    if (value >= 90) return 'bg-pos/80';
    if (value >= 80) return 'bg-pos/50';
    if (value >= 70) return 'bg-pos/30';
    if (value >= 60) return 'bg-warn/40';
    if (value >= 50) return 'bg-warn/60';
    return 'bg-neg/50';
  };

  return (
    <div className="bg-surface-1 border border-border rounded-panel shadow-panel p-4 md:p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-text-1">Cohort retention</h2>
        <span className="text-[11px] text-text-3">Monthly retention %</span>
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[640px]">
          <div className="grid grid-cols-[100px_60px_repeat(12,1fr)] gap-px bg-border rounded-control overflow-hidden">
            <div className="bg-surface-2 px-2 py-1.5 text-[10px] font-medium text-text-3 uppercase tracking-wider">Cohort</div>
            <div className="bg-surface-2 px-2 py-1.5 text-[10px] font-medium text-text-3 uppercase tracking-wider text-right">Signed</div>
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="bg-surface-2 px-1 py-1.5 text-[10px] font-medium text-text-3 text-center">{i + 1}m</div>
            ))}
            {cohorts.map((row, ri) => (
              <>
                <div key={`c-${ri}`} className="bg-surface-1 px-2 py-2 text-[11px] text-text-2 font-mono">{row.cohort}</div>
                <div key={`s-${ri}`} className="bg-surface-1 px-2 py-2 text-[11px] text-text-3 font-mono text-right">{row.signed}</div>
                {row.months.map((val, ci) => (
                  <motion.div
                    key={`m-${ri}-${ci}`}
                    className={`relative px-1 py-2 flex items-center justify-center cursor-default ${getColor(val)}`}
                    onMouseEnter={() => setHovered({ row: ri, col: ci, value: val })}
                    onMouseLeave={() => setHovered(null)}
                    whileHover={{ scale: 1.05 }}
                  >
                    <span className="text-[10px] font-mono text-text-1 tabular-nums">
                      {val !== null ? `${val}%` : '—'}
                    </span>
                    {hovered?.row === ri && hovered?.col === ci && val !== null && (
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-surface-2 border border-border rounded-control px-2 py-1 text-[11px] text-text-1 whitespace-nowrap z-10 shadow-lg">
                        {row.cohort} · Month {ci + 1}: {val}%
                      </div>
                    )}
                  </motion.div>
                ))}
              </>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
