import { useTheme } from '../hooks/useTheme';
import { Bell, Palette, Users } from 'lucide-react';

export function Settings() {
  const { theme, toggle } = useTheme();

  return (
    <div className="max-w-2xl space-y-6">
      <div className="bg-surface-1 border border-border rounded-panel shadow-panel p-5">
        <div className="flex items-center gap-2 mb-4">
          <Palette className="w-4 h-4 text-text-3" />
          <h2 className="text-sm font-semibold text-text-1">Appearance</h2>
        </div>
        <div className="flex items-center justify-between py-3 border-b border-border/50">
          <div>
            <p className="text-sm text-text-1">Theme</p>
            <p className="text-[11px] text-text-3">Choose your preferred color scheme</p>
          </div>
          <button
            onClick={toggle}
            className="px-3 py-1.5 bg-surface-2 border border-border rounded-control text-sm text-text-1 hover:bg-surface-2/80"
          >
            {theme === 'dark' ? 'Dark' : 'Light'}
          </button>
        </div>
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-sm text-text-1">Density</p>
            <p className="text-[11px] text-text-3">Compact or comfortable spacing</p>
          </div>
          <span className="text-sm text-text-3">Comfortable</span>
        </div>
      </div>

      <div className="bg-surface-1 border border-border rounded-panel shadow-panel p-5">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-4 h-4 text-text-3" />
          <h2 className="text-sm font-semibold text-text-1">Notifications</h2>
        </div>
        {['Churn alerts', 'Expansion opportunities', 'Weekly digest', 'Report completions'].map((item, i) => (
          <div key={i} className="flex items-center justify-between py-3 border-b border-border/50 last:border-0">
            <span className="text-sm text-text-1">{item}</span>
            <div className="w-8 h-4 bg-accent rounded-full relative cursor-pointer">
              <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-bg rounded-full" />
            </div>
          </div>
        ))}
      </div>

      <div className="bg-surface-1 border border-border rounded-panel shadow-panel p-5">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-4 h-4 text-text-3" />
          <h2 className="text-sm font-semibold text-text-1">Workspace</h2>
        </div>
        <div className="py-3">
          <p className="text-sm text-text-1 mb-1">Beacon Systems</p>
          <p className="text-[11px] text-text-3">12 members · Pro plan</p>
        </div>
      </div>
    </div>
  );
}
