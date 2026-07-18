import { useState, useEffect, useCallback } from 'react';

export interface CommandItem {
  id: string;
  label: string;
  shortcut?: string;
  action: () => void;
}

export function useCommandPalette(commands: CommandItem[]) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const run = useCallback(
    (id: string) => {
      const cmd = commands.find((c) => c.id === id);
      if (cmd) {
        cmd.action();
        setOpen(false);
        setQuery('');
      }
    },
    [commands]
  );

  return { open, setOpen, query, setQuery, filtered, run };
}
