import { useCallback, useEffect, useRef, useState } from 'react';

interface HoldButtonProps {
  label: string;
  labelHi: string;
  holdDurationMs?: number;
  onComplete: () => void;
}

export function HoldButton({
  label,
  labelHi,
  holdDurationMs = 1200,
  onComplete,
}: HoldButtonProps) {
  const [progress, setProgress] = useState(0);
  const [isHolding, setIsHolding] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const stopHolding = useCallback(() => {
    setIsHolding(false);
    setProgress(0);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const startHolding = useCallback(() => {
    if (isHolding) return;
    setIsHolding(true);
    startTimeRef.current = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTimeRef.current;
      const pct = Math.min(100, (elapsed / holdDurationMs) * 100);
      setProgress(pct);
      if (pct >= 100) {
        stopHolding();
        if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
          navigator.vibrate(40);
        }
        onComplete();
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, [holdDurationMs, isHolding, onComplete, stopHolding]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return (
    <button
      type="button"
      onPointerDown={startHolding}
      onPointerUp={stopHolding}
      onPointerLeave={stopHolding}
      onPointerCancel={stopHolding}
      onKeyDown={(e) => {
        if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
          e.preventDefault();
          startHolding();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === ' ' || e.key === 'Enter') {
          stopHolding();
        }
      }}
      aria-label={`${label} (${labelHi}). Hold for 1.2 seconds.`}
      className="relative overflow-hidden min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center gap-gutter-xs hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary select-none"
    >
      <span
        aria-hidden="true"
        className="absolute inset-y-0 left-0 bg-primary-container transition-none pointer-events-none"
        style={{ width: `${progress}%` }}
      />
      <span className="relative z-10 font-headline text-label-lg">
        {label} · <span lang="hi">{labelHi}</span>
      </span>
    </button>
  );
}
