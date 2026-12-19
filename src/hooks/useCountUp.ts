import { useEffect, useState } from 'react';

export function useCountUp(target: number, reduce: boolean): number {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!target) return;
    if (reduce || target < 2) {
      setValue(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const D = 900;
    const f = (t: number) => {
      const k = Math.min(1, (t - t0) / D);
      const e = 1 - Math.pow(1 - k, 3);
      setValue(target * e);
      if (k < 1) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
    return () => cancelAnimationFrame(raf);
  }, [target, reduce]);

  return value;
}
