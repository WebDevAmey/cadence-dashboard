import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { cn } from '../lib/utils';
import type { CommandItem } from '../hooks/useCommandPalette';

interface Props {
  open: boolean;
  onClose: () => void;
  query: string;
  onQueryChange: (q: string) => void;
  items: CommandItem[];
  onSelect: (id: string) => void;
}

export function CommandPalette({ open, onClose, query, onQueryChange, items, onSelect }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.15 }}
            className="w-full max-w-lg bg-surface-1 border border-border rounded-panel shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 px-4 h-12 border-b border-border">
              <Search className="w-4 h-4 text-text-3" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder="Search commands, screens, accounts..."
                className="flex-1 bg-transparent text-sm text-text-1 placeholder:text-text-3 outline-none"
              />
              <button onClick={onClose} className="text-text-3 hover:text-text-1">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-72 overflow-y-auto py-1">
              {items.length === 0 ? (
                <div className="px-4 py-6 text-center text-sm text-text-3">No results found</div>
              ) : (
                items.map((item, i) => (
                  <button
                    key={item.id}
                    onClick={() => onSelect(item.id)}
                    className={cn(
                      'w-full flex items-center justify-between px-4 py-2.5 text-sm transition-colors',
                      i === 0 ? 'bg-surface-2/50 text-text-1' : 'text-text-2 hover:bg-surface-2/30 hover:text-text-1'
                    )}
                  >
                    <span>{item.label}</span>
                    {item.shortcut && (
                      <kbd className="px-1.5 py-0.5 rounded bg-surface-2 text-[10px] font-mono text-text-3 border border-border">
                        {item.shortcut}
                      </kbd>
                    )}
                  </button>
                ))
              )}
            </div>
            <div className="px-4 py-2 border-t border-border text-[10px] text-text-3 flex items-center gap-3">
              <span>↑↓ to navigate</span>
              <span>↵ to select</span>
              <span>esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
