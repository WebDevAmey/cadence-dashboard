import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  BarChart3,
  Users,
  Layers,
  Radio,
  FileText,
  Settings,
  Search,
  ChevronDown,
  Command,
  Menu,
  X,
} from 'lucide-react';
import { cn } from '../lib/utils';
import type { Screen, DateRange } from '../types';

const navItems: { id: Screen; label: string; icon: React.ElementType }[] = [
  { id: 'pulse', label: 'Pulse', icon: Activity },
  { id: 'revenue', label: 'Revenue', icon: BarChart3 },
  { id: 'accounts', label: 'Accounts', icon: Users },
  { id: 'cohorts', label: 'Cohorts', icon: Layers },
  { id: 'signals', label: 'Signals', icon: Radio },
  { id: 'reports', label: 'Reports', icon: FileText },
];

interface ShellProps {
  screen: Screen;
  onNavigate: (s: Screen) => void;
  dateRange: DateRange;
  onDateRangeChange: (r: DateRange) => void;
  onOpenPalette: () => void;
  children: React.ReactNode;
}

export function Shell({ screen, onNavigate, dateRange, onDateRangeChange, onOpenPalette, children }: ShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-bg text-text-1 font-sans">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden md:flex flex-col border-r border-border bg-surface-1 transition-all duration-200',
          sidebarOpen ? 'w-56' : 'w-16'
        )}
      >
        <div className="flex items-center gap-2 px-4 h-14 border-b border-border">
          <div className="w-7 h-7 rounded-control bg-accent flex items-center justify-center shrink-0">
            <Activity className="w-4 h-4 text-bg" />
          </div>
          {sidebarOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-1 text-sm font-semibold tracking-tight"
            >
              <span className="text-text-1">Beacon</span>
              <ChevronDown className="w-3.5 h-3.5 text-text-3" />
            </motion.div>
          )}
        </div>

        <nav className="flex-1 py-3 px-2 space-y-0.5">
          {navItems.map((item) => {
            const active = screen === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-control text-sm font-medium transition-colors relative',
                  active
                    ? 'text-accent bg-surface-2'
                    : 'text-text-2 hover:text-text-1 hover:bg-surface-2/50'
                )}
              >
                {active && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-accent rounded-full"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <Icon className="w-4 h-4 shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="p-2 border-t border-border">
          <button
            onClick={() => onNavigate('settings')}
            className={cn(
              'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-control text-sm font-medium transition-colors',
              screen === 'settings'
                ? 'text-accent bg-surface-2'
                : 'text-text-2 hover:text-text-1 hover:bg-surface-2/50'
            )}
          >
            <Settings className="w-4 h-4 shrink-0" />
            {sidebarOpen && <span>Settings</span>}
          </button>
        </div>
      </aside>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-surface-1 border-r border-border z-50 flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between px-4 h-14 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-control bg-accent flex items-center justify-center">
                    <Activity className="w-4 h-4 text-bg" />
                  </div>
                  <span className="text-sm font-semibold">Beacon</span>
                </div>
                <button onClick={() => setMobileOpen(false)}>
                  <X className="w-5 h-5 text-text-2" />
                </button>
              </div>
              <nav className="flex-1 py-3 px-2 space-y-0.5">
                {navItems.map((item) => {
                  const active = screen === item.id;
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { onNavigate(item.id); setMobileOpen(false); }}
                      className={cn(
                        'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-control text-sm font-medium',
                        active ? 'text-accent bg-surface-2' : 'text-text-2'
                      )}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-14 border-b border-border flex items-center justify-between px-4 shrink-0 bg-surface-1/50 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <button className="md:hidden text-text-2" onClick={() => setMobileOpen(true)}>
              <Menu className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSidebarOpen((s) => !s)}
              className="hidden md:block text-text-3 hover:text-text-1"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h1 className="text-sm font-semibold tracking-tight capitalize">{screen}</h1>
          </div>

          <div className="flex items-center gap-2">
            {/* Date range */}
            <div className="hidden sm:flex items-center bg-surface-2 rounded-control p-0.5">
              {(['7D', '30D', '90D', '12M'] as DateRange[]).map((r) => (
                <button
                  key={r}
                  onClick={() => onDateRangeChange(r)}
                  className={cn(
                    'px-2.5 py-1 text-xs font-medium rounded-[4px] transition-colors',
                    dateRange === r
                      ? 'bg-surface-1 text-text-1 shadow-sm'
                      : 'text-text-3 hover:text-text-2'
                  )}
                >
                  {r}
                </button>
              ))}
            </div>

            {/* Search */}
            <button
              onClick={onOpenPalette}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-control bg-surface-2 text-text-3 hover:text-text-2 text-xs"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="hidden lg:inline-flex items-center px-1 py-0.5 rounded bg-surface-1 text-[10px] font-mono text-text-3 border border-border">
                <Command className="w-2.5 h-2.5 mr-0.5" />K
              </kbd>
            </button>

            {/* Avatar */}
            <div className="w-7 h-7 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-[10px] font-bold text-accent">
              BS
            </div>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6">
          <motion.div
            key={screen + dateRange}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="max-w-[1440px] mx-auto"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}
