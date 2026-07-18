import { useState, useMemo } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { Shell } from './components/Shell';
import { CommandPalette } from './components/CommandPalette';
import { useCommandPalette } from './hooks/useCommandPalette';
import { Pulse } from './screens/Pulse';
import { Revenue } from './screens/Revenue';
import { Accounts } from './screens/Accounts';
import { Cohorts } from './screens/Cohorts';
import { Signals } from './screens/Signals';
import { Reports } from './screens/Reports';
import { Settings } from './screens/Settings';
import type { Screen, DateRange } from './types';

const screenMap: Record<string, Screen> = {
  '/': 'pulse',
  '/revenue': 'revenue',
  '/accounts': 'accounts',
  '/cohorts': 'cohorts',
  '/signals': 'signals',
  '/reports': 'reports',
  '/settings': 'settings',
};

const routeMap: Record<Screen, string> = {
  pulse: '/',
  revenue: '/revenue',
  accounts: '/accounts',
  cohorts: '/cohorts',
  signals: '/signals',
  reports: '/reports',
  settings: '/settings',
};

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [dateRange, setDateRange] = useState<DateRange>('30D');

  const currentScreen = screenMap[location.pathname] || 'pulse';

  const commands = useMemo(() => [
    { id: 'pulse', label: 'Go to Pulse', shortcut: 'G P', action: () => navigate('/') },
    { id: 'revenue', label: 'Go to Revenue', shortcut: 'G R', action: () => navigate('/revenue') },
    { id: 'accounts', label: 'Go to Accounts', shortcut: 'G A', action: () => navigate('/accounts') },
    { id: 'cohorts', label: 'Go to Cohorts', shortcut: 'G C', action: () => navigate('/cohorts') },
    { id: 'signals', label: 'Go to Signals', shortcut: 'G S', action: () => navigate('/signals') },
    { id: 'reports', label: 'Go to Reports', shortcut: 'G E', action: () => navigate('/reports') },
    { id: 'settings', label: 'Go to Settings', shortcut: 'G T', action: () => navigate('/settings') },
    { id: 'theme', label: 'Toggle theme', shortcut: 'T', action: () => document.documentElement.classList.toggle('dark') },
  ], [navigate]);

  const palette = useCommandPalette(commands);

  const handleNavigate = (screen: Screen) => {
    navigate(routeMap[screen]);
  };

  return (
    <div className="antialiased">
      <Shell
        screen={currentScreen}
        onNavigate={handleNavigate}
        dateRange={dateRange}
        onDateRangeChange={setDateRange}
        onOpenPalette={() => palette.setOpen(true)}
      >
        <Routes>
          <Route path="/" element={<Pulse dateRange={dateRange} />} />
          <Route path="/revenue" element={<Revenue dateRange={dateRange} />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/cohorts" element={<Cohorts />} />
          <Route path="/signals" element={<Signals />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Shell>

      <CommandPalette
        open={palette.open}
        onClose={() => palette.setOpen(false)}
        query={palette.query}
        onQueryChange={palette.setQuery}
        items={palette.filtered}
        onSelect={palette.run}
      />
    </div>
  );
}
