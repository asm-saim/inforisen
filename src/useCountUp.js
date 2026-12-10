import { useEffect, useState } from "react";

// Counts from 0 to `end` once on mount. Respects reduced-motion.
export function useCountUp(end, duration = 1500, decimals = 0) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(end);
      return;
    }
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const p = Math.min((t - start) / duration, 1);
      setVal(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [end, duration]);

  return decimals
    ? val.toFixed(decimals)
    : Math.round(val).toLocaleString("en-US");
}
