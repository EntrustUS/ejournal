import React, { useEffect, useRef, useState } from 'react';

/* -------------------------------------------------------------------------- */
/* Single shared two-phase passive rAF scroll scheduler (batched read -> write) */
/* Eliminates forced reflows / layout thrashing across all 3D scroll scenes   */
/* -------------------------------------------------------------------------- */
type ScrollSubscriber = () => void;

interface BatchedJob {
  read: () => unknown;
  write: (data: unknown) => void;
}

const scrollSubscribers = new Set<ScrollSubscriber>();
const batchedJobs = new Set<BatchedJob>();
let schedulerBound = false;
let schedulerRaf = 0;
let cachedVh = typeof window !== 'undefined' ? window.innerHeight || 800 : 800;
let cachedVw = typeof window !== 'undefined' ? window.innerWidth || 1200 : 1200;

function onViewportResize() {
  cachedVh = window.innerHeight || 800;
  cachedVw = window.innerWidth || 1200;
  scheduleFlush();
}

function flushSubscribers() {
  schedulerRaf = 0;
  // Phase 1: Batch all DOM reads (getBoundingClientRect, etc.)
  const results: Array<[BatchedJob, unknown]> = [];
  batchedJobs.forEach((job) => {
    results.push([job, job.read()]);
  });
  // Phase 2: Batch all DOM writes (style.transform, style.opacity, CSS vars)
  for (let i = 0; i < results.length; i++) {
    results[i][0].write(results[i][1]);
  }
  scrollSubscribers.forEach((fn) => fn());
}

function scheduleFlush() {
  if (!schedulerRaf && typeof requestAnimationFrame !== 'undefined') {
    schedulerRaf = requestAnimationFrame(flushSubscribers);
  }
}

function bindScheduler() {
  if (!schedulerBound && typeof window !== 'undefined') {
    schedulerBound = true;
    cachedVh = window.innerHeight || 800;
    cachedVw = window.innerWidth || 1200;
    window.addEventListener('scroll', scheduleFlush, { passive: true });
    window.addEventListener('resize', onViewportResize, { passive: true });
  }
}

function maybeUnbindScheduler() {
  if (
    scrollSubscribers.size === 0 &&
    batchedJobs.size === 0 &&
    schedulerBound &&
    typeof window !== 'undefined'
  ) {
    schedulerBound = false;
    window.removeEventListener('scroll', scheduleFlush);
    window.removeEventListener('resize', onViewportResize);
    if (schedulerRaf) {
      cancelAnimationFrame(schedulerRaf);
      schedulerRaf = 0;
    }
  }
}

function subscribeScroll(fn: ScrollSubscriber): () => void {
  scrollSubscribers.add(fn);
  bindScheduler();
  return () => {
    scrollSubscribers.delete(fn);
    maybeUnbindScheduler();
  };
}

function subscribeBatchedScroll<T>(
  read: () => T,
  write: (data: T) => void
): () => void {
  const job: BatchedJob = {
    read: read as () => unknown,
    write: write as (data: unknown) => void,
  };
  batchedJobs.add(job);
  bindScheduler();
  scheduleFlush();
  return () => {
    batchedJobs.delete(job);
    maybeUnbindScheduler();
  };
}

function clamp(v: number, min: number, max: number) {
  return v < min ? min : v > max ? max : v;
}

/** Smoothly maps [edge0, edge1] into [0, 1] with cubic Hermite curve */
function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Shared hook for direct-DOM scroll-driven GPU transforms (zero React re-renders) */
function useScrollTransform(
  callback: (el: HTMLElement) => void
): React.RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement | null>(null);
  const cbRef = useRef(callback);
  cbRef.current = callback;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = ref.current;
    if (prefersReduced || !el) return;

    let visible = true;
    let frame = 0;
    const run = () => {
      frame = 0;
      if (visible && ref.current) cbRef.current(ref.current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(run);
    };
    const observer = typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          ([entry]) => {
            visible = entry.isIntersecting;
            if (visible) schedule();
          },
          { rootMargin: '200px 0px 200px 0px', threshold: 0 }
        )
      : null;

    if (observer) observer.observe(el);

    const unsubscribe = subscribeScroll(schedule);
    schedule();
    return () => {
      unsubscribe();
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

/* -------------------------------------------------------------------------- */
/* ScrollReveal: Intersection-triggered crisp entrance                        */
/* -------------------------------------------------------------------------- */
type RevealVariant =
  | 'fade-up'
  | 'slide-left'
  | 'slide-right'
  | 'scale-in'
  | 'fade-in'
  | 'blur-up'
  | 'tilt-up'
  | 'flip-left'
  | 'flip-right'
  | 'depth-pop';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: RevealVariant;
  delay?: number;
  className?: string;
  once?: boolean;
}

export function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  className = '',
  once = true,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setVisible(false);
          }
        });
      },
      {
        threshold: 0.04,
        rootMargin: '40px 0px -12px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once]);

  const variantClassMap: Record<RevealVariant, string> = {
    'fade-up': 'reveal-fade-up',
    'slide-left': 'reveal-slide-left',
    'slide-right': 'reveal-slide-right',
    'scale-in': 'reveal-scale-in',
    'blur-up': 'reveal-blur-up',
    'fade-in': 'reveal-fade-in',
    'tilt-up': 'reveal-tilt-up',
    'flip-left': 'reveal-flip-left',
    'flip-right': 'reveal-flip-right',
    'depth-pop': 'reveal-depth-pop',
  };

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${variantClassMap[variant]} ${visible ? 'is-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollTextDepth: Editorial 3D headline un-tilt & depth settle on scroll    */
/* -------------------------------------------------------------------------- */
interface ScrollTextDepthProps {
  children: React.ReactNode;
  direction?: 'up' | 'left' | 'right';
  className?: string;
}

export function ScrollTextDepth({
  children,
  direction = 'up',
  className = '',
}: ScrollTextDepthProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    return subscribeBatchedScroll(
      () => {
        const outer = outerRef.current;
        if (!outer) return null;
        return outer.getBoundingClientRect().top;
      },
      (top) => {
        const inner = innerRef.current;
        if (top === null || !inner) return;
        const vh = cachedVh;
        const enter = 1 - smoothstep(0.98 * vh, 0.62 * vh, top);
        const exit = smoothstep(0.18 * vh, -0.22 * vh, top);
        const m = cachedVw < 768 ? 0.55 : 1;

        const rx = (enter * 24 - exit * 11) * m;
        const ry =
          (direction === 'left'
            ? -enter * 14 + exit * 6
            : direction === 'right'
              ? enter * 14 - exit * 6
              : 0) * m;
        const ty = (enter * 28 - exit * 16) * m;
        const tz = -(enter * 64 + exit * 28) * m;
        const sc = 1 - (enter * 0.06 + exit * 0.03) * m;
        const op = clamp(1 - enter * 0.52 - exit * 0.28, 0.4, 1);

        inner.style.transform = `translate3d(0, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        inner.style.opacity = op.toFixed(3);
      }
    );
  }, [direction]);

  return (
    <div ref={outerRef} className={className} style={{ perspective: '1200px' }}>
      <div
        ref={innerRef}
        className="will-change-transform"
        style={{ transformOrigin: 'center bottom' }}
      >
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollFanCard: Continuous 3D deck fan choreography for card grids          */
/* -------------------------------------------------------------------------- */
type ResponsiveColumns = number | { base: number; sm?: number; lg?: number };

interface ScrollFanCardProps {
  children: React.ReactNode;
  index: number;
  columns?: ResponsiveColumns;
  intensity?: number; // 0.6 = subtle, 1 = pronounced, 1.3 = dramatic
  rounded?: string;
  className?: string;
}

export function ScrollFanCard({
  children,
  index,
  columns = 3,
  intensity = 1,
  rounded = 'rounded-[20px]',
  className = '',
}: ScrollFanCardProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const resolveCols = (vw: number) => {
      if (typeof columns === 'number') return columns;
      if (vw >= 1024 && columns.lg) return columns.lg;
      if (vw >= 640 && columns.sm) return columns.sm;
      return columns.base;
    };

    return subscribeBatchedScroll(
      () => {
        const outer = outerRef.current;
        if (!outer) return null;
        const rect = outer.getBoundingClientRect();
        return { top: rect.top, height: rect.height };
      },
      (rect) => {
        const inner = innerRef.current;
        if (!rect || !inner) return;
        const vh = cachedVh;
        const vw = cachedVw;
        const mobileScale = vw < 768 ? 0.55 : 1;
        const activeCols = resolveCols(vw);

        const center = rect.top + rect.height / 2;
        const raw = (center - vh * 0.5) / (vh * 0.68);
        const enter = smoothstep(0.22, 1.0, Math.max(0, raw));
        const exit = smoothstep(0.28, 1.0, Math.max(0, -raw));
        const amt = (enter - exit * 0.6) * intensity * mobileScale;
        const mag = (enter + exit * 0.6) * intensity * mobileScale;

        const colIdx = index % activeCols;
        const normCol = activeCols <= 1 ? 0 : (colIdx / (activeCols - 1)) * 2 - 1;

        const ry = normCol * -22 * amt;
        const rx = (18 * enter - 11 * exit) * intensity * mobileScale;
        const rz = normCol * 4.2 * amt;
        const tx = normCol * -24 * Math.abs(amt);
        const ty = (34 * enter - 18 * exit) * mobileScale;
        const tz = -(78 * enter + 36 * exit) * intensity * mobileScale;
        const sc = clamp(1 - 0.075 * mag, 0.87, 1.02);

        const sheenPos = clamp(50 - raw * 56, 0, 100);

        inner.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, ${tz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
        inner.style.setProperty('--scroll-sheen-pos', `${sheenPos.toFixed(1)}%`);
        inner.style.setProperty('--scroll-sheen-opacity', (Math.min(0.68, mag * 0.68)).toFixed(2));
      }
    );
  }, [index, columns, intensity]);

  return (
    <div ref={outerRef} className={`h-full ${rounded} ${className}`} style={{ perspective: '1250px' }}>
      <div
        ref={innerRef}
        className={`h-full will-change-transform preserve-3d scroll-glass-sweep ${rounded}`}
        style={{ transformOrigin: 'center center' }}
      >
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ParallaxLayer: Smooth 3D translation + Z-depth + optional rotation         */
/* -------------------------------------------------------------------------- */
interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number;
  horizontal?: number;
  depthZ?: number;
  rotate?: number;
  rotateX?: number;
  rotateY?: number;
  className?: string;
}

export function ParallaxLayer({
  children,
  speed = 44,
  horizontal = 0,
  depthZ = 0,
  rotate = 0,
  rotateX = 0,
  rotateY = 0,
  className = '',
}: ParallaxLayerProps) {
  const ref = useScrollTransform((el) => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const vw = window.innerWidth || 1200;
    const m = vw < 768 ? 0.5 : 1;
    const p = clamp((rect.top + rect.height / 2 - vh / 2) / (vh + rect.height / 2), -1, 1);
    const tx = (p * horizontal * m).toFixed(1);
    const ty = (p * speed * m).toFixed(1);
    const tz = ((depthZ - Math.abs(p) * depthZ * 0.28) * m).toFixed(1);
    const parts = [
      ...(rotateX || rotateY || depthZ ? ['perspective(1000px)'] : []),
      `translate3d(${tx}px, ${ty}px, ${tz}px)`,
    ];
    if (rotateX) parts.push(`rotateX(${(p * rotateX * m).toFixed(2)}deg)`);
    if (rotateY) parts.push(`rotateY(${(p * rotateY * m).toFixed(2)}deg)`);
    if (rotate) parts.push(`rotateZ(${(p * rotate * m).toFixed(2)}deg)`);
    el.style.transform = parts.join(' ');
  });

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollFloatingPoly: Translucent 3D floating glass prism spinning on scroll */
/* -------------------------------------------------------------------------- */
interface ScrollFloatingPolyProps {
  className?: string;
  size?: number;
  speed?: number;
  spin?: number;
  shape?: 'diamond' | 'slab' | 'ring';
}

export function ScrollFloatingPoly({
  className = '',
  size = 92,
  speed = 48,
  spin = 1,
  shape = 'diamond',
}: ScrollFloatingPolyProps) {
  const ref = useScrollTransform((el) => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const p = clamp((rect.top + rect.height / 2 - vh / 2) / vh, -1, 1);
    const ty = (p * speed).toFixed(1);
    const rx = (28 + p * 54 * spin).toFixed(1);
    const ry = (-24 + p * 78 * spin).toFixed(1);
    const rz = (p * 42 * spin + (shape === 'diamond' ? 45 : 0)).toFixed(1);
    const sc = (0.94 + (1 - Math.abs(p)) * 0.14).toFixed(3);
    el.style.transform = `perspective(1000px) translate3d(0, ${ty}px, 32px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
  });

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none will-change-transform preserve-3d ${className}`}
      style={{ width: `${size}px`, height: `${size}px` }}
      ref={ref}
    >
      {shape === 'diamond' && (
        <div className="relative h-full w-full preserve-3d">
          <div className="absolute inset-0 rounded-2xl glass-prism" />
          <div
            className="absolute inset-2.5 rounded-xl border border-forest/25 dark:border-mint/30"
            style={{ transform: 'translateZ(18px)' }}
          />
        </div>
      )}
      {shape === 'slab' && (
        <div className="relative h-full w-full preserve-3d">
          <div className="absolute inset-0 rounded-3xl glass-prism" />
          <div
            className="absolute -inset-2 rounded-3xl border border-dashed border-coral/35 dark:border-coral-soft/30"
            style={{ transform: 'translateZ(-16px)' }}
          />
        </div>
      )}
      {shape === 'ring' && (
        <div className="relative h-full w-full preserve-3d">
          <div className="absolute inset-0 rounded-full border-[3px] border-forest/24 dark:border-mint/34 shadow-[0_0_24px_rgba(143,224,192,0.28)]" />
          <div
            className="absolute inset-3 rounded-full border border-coral/40 dark:border-coral-soft/40 border-dashed"
            style={{ transform: 'rotateX(62deg)' }}
          />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollTiltStage: Continuous scroll-linked 3D rotation/translation stage    */
/* -------------------------------------------------------------------------- */
interface ScrollTiltStageProps {
  children: React.ReactNode;
  rotateX?: [number, number];
  rotateY?: [number, number];
  rotateZ?: [number, number];
  translateY?: [number, number];
  translateZ?: [number, number];
  scale?: [number, number];
  perspective?: number;
  preserve3d?: boolean;
  className?: string;
}

export function ScrollTiltStage({
  children,
  rotateX = [12, -6],
  rotateY = [0, 0],
  rotateZ = [0, 0],
  translateY = [26, -20],
  translateZ = [-42, 18],
  scale = [0.95, 1.02],
  perspective = 1300,
  preserve3d = true,
  className = '',
}: ScrollTiltStageProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const cfgRef = useRef({ rotateX, rotateY, rotateZ, translateY, translateZ, scale });
  cfgRef.current = { rotateX, rotateY, rotateZ, translateY, translateZ, scale };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const update = () => {
      const outer = outerRef.current;
      const inner = innerRef.current;
      if (!outer || !inner) return;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const vw = window.innerWidth || 1200;
      const m = vw < 768 ? 0.55 : 1;
      const t = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
      const lerp = (pair: [number, number]) => pair[0] + (pair[1] - pair[0]) * t;
      const cfg = cfgRef.current;

      const rx = (lerp(cfg.rotateX) * m).toFixed(2);
      const ry = (lerp(cfg.rotateY) * m).toFixed(2);
      const rz = (lerp(cfg.rotateZ) * m).toFixed(2);
      const ty = (lerp(cfg.translateY) * m).toFixed(1);
      const tz = (lerp(cfg.translateZ) * m).toFixed(1);
      const sc = (1 + (lerp(cfg.scale) - 1) * m).toFixed(4);

      inner.style.transform = `translate3d(0, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
      inner.style.setProperty('--scroll-sheen-pos', `${(t * 115 - 10).toFixed(1)}%`);
    };

    update();
    return subscribeScroll(update);
  }, []);

  return (
    <div
      ref={outerRef}
      className={className}
      style={{ perspective: `${perspective}px` }}
    >
      <div
        ref={innerRef}
        className={`will-change-transform ${preserve3d ? 'preserve-3d' : ''}`}
      >
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollDepthHero: Multi-axis 3D hero showcase rig pivoting away on scroll   */
/* -------------------------------------------------------------------------- */
export function ScrollDepthHero({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useScrollTransform((el) => {
    const vh = window.innerHeight || 800;
    const vw = window.innerWidth || 1200;
    const m = vw < 768 ? 0.5 : 1;
    const t = clamp(window.scrollY / (vh * 0.9), 0, 1);
    const rx = (t * 18 * m).toFixed(2);
    const ry = ((-4 + t * 18) * m).toFixed(2);
    const rz = (t * -3.6 * m).toFixed(2);
    const ty = (t * 44 * m).toFixed(1);
    const tz = (-t * 92 * m).toFixed(1);
    const sc = (1 - t * 0.08 * m).toFixed(4);
    el.style.transform = `perspective(1350px) translate3d(0, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${sc})`;
    el.style.setProperty('--scroll-sheen-pos', `${(14 + t * 96).toFixed(1)}%`);
    el.style.setProperty('--scroll-sheen-opacity', (0.16 + t * 0.52).toFixed(2));
  });

  return (
    <div
      ref={ref}
      className={`will-change-transform preserve-3d ${className}`}
      style={{ transformOrigin: 'center center' }}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollHairlineProgress: Scroll-drawn horizontal rule accent                */
/* -------------------------------------------------------------------------- */
export function ScrollHairlineProgress({ className = '' }: { className?: string }) {
  const ref = useScrollTransform((el) => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const progress = smoothstep(vh * 0.92, vh * 0.35, rect.top);
    el.style.transform = `scaleX(${progress.toFixed(4)})`;
  });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-[2px] origin-left bg-gradient-to-r from-forest via-mint to-coral will-change-transform ${className}`}
      style={{ transform: 'scaleX(0)' }}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Interactive3DCard: Pointer-tracked tactile 3D tilt + specular sheen        */
/* -------------------------------------------------------------------------- */
interface Interactive3DCardProps {
  children: React.ReactNode;
  maxTilt?: number;
  sheen?: boolean;
  className?: string;
}

export function Interactive3DCard({
  children,
  maxTilt = 9,
  sheen = true,
  className = '',
}: Interactive3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (prefersReduced || isCoarse) return;

    let moveRaf = 0;

    const handleMove = (e: PointerEvent) => {
      const clientX = e.clientX;
      const clientY = e.clientY;
      if (moveRaf) cancelAnimationFrame(moveRaf);
      moveRaf = requestAnimationFrame(() => {
        moveRaf = 0;
        const rect = el.getBoundingClientRect();
        const px = (clientX - rect.left) / rect.width;
        const py = (clientY - rect.top) / rect.height;
        const ry = (px - 0.5) * maxTilt * 2;
        const rx = (0.5 - py) * maxTilt * 2;

        el.style.transition = 'transform 110ms cubic-bezier(0.2, 0.8, 0.2, 1)';
        el.style.transform = `perspective(1100px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -4px, 18px)`;
        if (sheen) {
          el.style.setProperty('--sheen-x', `${(px * 100).toFixed(1)}%`);
          el.style.setProperty('--sheen-y', `${(py * 100).toFixed(1)}%`);
          el.style.setProperty('--sheen-opacity', '1');
        }
      });
    };

    const handleLeave = () => {
      if (moveRaf) {
        cancelAnimationFrame(moveRaf);
        moveRaf = 0;
      }
      el.style.transition = 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
      if (sheen) {
        el.style.setProperty('--sheen-opacity', '0');
      }
    };

    el.addEventListener('pointermove', handleMove, { passive: true });
    el.addEventListener('pointerleave', handleLeave, { passive: true });
    return () => {
      if (moveRaf) cancelAnimationFrame(moveRaf);
      el.removeEventListener('pointermove', handleMove);
      el.removeEventListener('pointerleave', handleLeave);
    };
  }, [maxTilt, sheen]);

  return (
    <div
      ref={ref}
      className={`will-change-transform preserve-3d ${sheen ? 'tilt-sheen' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollOrbitRings: Multi-axis 3D orbital gyroscope rings                    */
/* -------------------------------------------------------------------------- */
export function ScrollOrbitRings({
  className = '',
  tone = 'mint',
  gyro = false,
}: {
  className?: string;
  tone?: 'mint' | 'iris';
  gyro?: boolean;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const ring1Ref = useRef<HTMLDivElement>(null);
  const ring2Ref = useRef<HTMLDivElement>(null);
  const ring3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const update = () => {
      const outer = outerRef.current;
      if (!outer) return;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const p = clamp((rect.top + rect.height / 2 - vh / 2) / vh, -1, 1);

      if (ring1Ref.current) {
        ring1Ref.current.style.transform = `perspective(1200px) rotateX(${(64 + p * 28).toFixed(1)}deg) rotateY(${(p * 24).toFixed(1)}deg) rotateZ(${(p * 78).toFixed(1)}deg)`;
      }
      if (ring2Ref.current && gyro) {
        ring2Ref.current.style.transform = `perspective(1200px) rotateX(${(118 - p * 34).toFixed(1)}deg) rotateY(${(42 + p * 44).toFixed(1)}deg) rotateZ(${(-p * 90).toFixed(1)}deg)`;
      }
      if (ring3Ref.current && gyro) {
        ring3Ref.current.style.transform = `perspective(1200px) rotateX(${(32 + p * 46).toFixed(1)}deg) rotateY(${(-36 + p * 36).toFixed(1)}deg) rotateZ(${(p * 64).toFixed(1)}deg)`;
      }
    };

    update();
    return subscribeScroll(update);
  }, [gyro]);

  const ringColor =
    tone === 'mint'
      ? 'border-mint/26'
      : 'border-forest/24 dark:border-mint/22';
  const dotColor = tone === 'mint' ? 'bg-mint' : 'bg-forest dark:bg-mint';

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none flex items-center justify-center ${className}`}
    >
      <div className="relative h-full w-full preserve-3d">
        <div
          ref={ring1Ref}
          className="absolute inset-0 will-change-transform preserve-3d"
        >
          <div
            className={`animate-orbit-slow absolute inset-0 rounded-full border border-dashed ${ringColor}`}
          >
            <span
              className={`absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full ${dotColor} shadow-md`}
            />
          </div>
          {!gyro && (
            <div
              className={`animate-orbit-reverse absolute inset-[12%] rounded-full border ${ringColor}`}
            >
              <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-coral-soft shadow-sm" />
            </div>
          )}
          <div
            className={`absolute inset-[26%] rounded-full border border-dotted ${ringColor}`}
          />
        </div>

        {gyro && (
          <>
            <div
              ref={ring2Ref}
              className="absolute inset-[10%] will-change-transform preserve-3d rounded-full border border-coral-soft/28"
            >
              <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 h-2.5 w-2.5 rounded-full bg-coral-soft shadow-sm" />
            </div>
            <div
              ref={ring3Ref}
              className={`absolute inset-[20%] will-change-transform preserve-3d rounded-full border border-dashed ${ringColor}`}
            >
              <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 h-2 w-2 rounded-full ${dotColor}`} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollScaleFrame: Apple-style 3D frame leveling out with specular sheen    */
/* -------------------------------------------------------------------------- */
export function ScrollScaleFrame({
  children,
  className = '',
  tiltY = 0,
  rounded = 'rounded-[28px]',
}: {
  children: React.ReactNode;
  className?: string;
  tiltY?: number;
  rounded?: string;
}) {
  const ref = useScrollTransform((el) => {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const vw = window.innerWidth || 1200;
    const m = vw < 768 ? 0.5 : 1;
    const raw = (rect.top - vh * 0.14) / (vh * 0.85);
    const t = clamp(raw, 0, 1);
    const exitRaw = (vh * 0.12 - rect.bottom) / (vh * 0.88);
    const exitT = clamp(exitRaw, 0, 1);
    const scale = 1 - (t * 0.075 + exitT * 0.045) * m;
    const rotateX = (t * 17 - exitT * 10) * m;
    const rotateY = (t - exitT) * tiltY * 1.45 * m;
    const tz = -(t * 84 + exitT * 44) * m;
    const sheenPos = clamp(12 + (1 - t) * 76 + exitT * 36, 0, 115);

    el.style.transform = `perspective(1350px) translate3d(0, 0, ${tz.toFixed(1)}px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
    el.style.setProperty('--scroll-sheen-pos', `${sheenPos.toFixed(1)}%`);
    el.style.setProperty('--scroll-sheen-opacity', (0.34 + (1 - Math.abs(t - exitT)) * 0.4).toFixed(2));
  });

  return (
    <div
      ref={ref}
      className={`will-change-transform scroll-glass-sweep overflow-hidden ${rounded} ${className}`}
      style={{ transformOrigin: 'center top' }}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollDriftBand: 3D perspective tilted kinetic ribbon responding to scroll */
/* -------------------------------------------------------------------------- */
export function ScrollDriftBand({
  items,
  reverse = false,
}: {
  items: string[];
  reverse?: boolean;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const ribbonRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const update = () => {
      const outer = outerRef.current;
      const ribbon = ribbonRef.current;
      const track = trackRef.current;
      if (!outer || !ribbon || !track) return;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const p = clamp((rect.top + rect.height / 2 - vh / 2) / vh, -1, 1);

      const shift = (reverse ? -p : p) * 120 - 150;
      const skew = (p * 5).toFixed(2);
      const rx = (p * 18).toFixed(2);
      const sc = (1.02 - Math.abs(p) * 0.04).toFixed(4);

      ribbon.style.transform = `perspective(900px) rotateX(${rx}deg) scale(${sc})`;
      track.style.transform = `translate3d(${shift.toFixed(1)}px, 0, 0) skewX(${skew}deg)`;
    };

    update();
    return subscribeScroll(update);
  }, [reverse]);

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className="relative overflow-hidden py-1 bg-paper dark:bg-night select-none"
    >
      <div
        ref={ribbonRef}
        className="relative overflow-hidden py-3.5 bg-ink text-paper/80 border-y border-mint/22 shadow-[0_12px_32px_-12px_rgba(10,34,30,0.55)] will-change-transform"
      >
        <div
          ref={trackRef}
          className="flex items-center gap-8 whitespace-nowrap will-change-transform font-extrabold text-[15px] sm:text-[17px] tracking-wide"
        >
          {repeated.map((label, i) => (
            <span key={`${label}-${i}`} className="inline-flex items-center gap-8 shrink-0">
              <span className={i % 2 === 0 ? 'text-mint/90' : 'text-paper/70'}>{label}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-coral/80" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* ScrollProgressBar: Glowing top gradient reading rail                       */
/* -------------------------------------------------------------------------- */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const bar = barRef.current;
      if (!bar) return;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? clamp(scrollTop / docHeight, 0, 1) : 0;
      bar.style.transform = `scaleX(${pct.toFixed(4)})`;
    };

    update();
    return subscribeScroll(update);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full origin-left bg-gradient-to-r from-[#0E6B5E] via-[#8FE0C0] to-[#F2845C] shadow-[0_0_12px_rgba(143,224,192,0.75)] will-change-transform"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
