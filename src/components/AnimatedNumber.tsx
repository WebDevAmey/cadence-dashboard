import { useEffect, useState, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Props {
  value: number;
  formatter?: (n: number) => string;
  className?: string;
  duration?: number;
}

export function AnimatedNumber({ value, formatter = (n) => n.toLocaleString(), className, duration = 800 }: Props) {
  const [display, setDisplay] = useState(value);
  const reduced = useReducedMotion();
  const startRef = useRef<number>(0);
  const fromRef = useRef(value);
  const toRef = useRef(value);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (reduced) {
      setDisplay(value);
      return;
    }
    fromRef.current = display;
    toRef.current = value;
    startRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = fromRef.current + (toRef.current - fromRef.current) * eased;
      setDisplay(current);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [value, reduced, duration]);

  return <span className={className}>{formatter(display)}</span>;
}
