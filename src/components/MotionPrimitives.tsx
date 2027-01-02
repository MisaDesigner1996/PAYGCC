import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  direction?: 'up' | 'left' | 'right' | 'scale';
  delayMs?: number;
}

function isStaticMode(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return (
    params.has('preview') ||
    params.get('capture') === '1' ||
    Boolean(document.documentElement.dataset.previewMode) ||
    document.documentElement.dataset.captureMode === 'true'
  );
}

/**
 * Lightweight IntersectionObserver scroll reveal using compositor-only
 * transform and opacity transitions.
 */
export function Reveal({
  children,
  className = '',
  direction = 'up',
  delayMs = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(() => isStaticMode());

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isStaticMode()) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const hiddenTransform =
    direction === 'left'
      ? 'translate3d(-28px, 0, 0)'
      : direction === 'right'
        ? 'translate3d(28px, 0, 0)'
        : direction === 'scale'
          ? 'scale(0.95) translate3d(0, 14px, 0)'
          : 'translate3d(0, 24px, 0)';

  const staticNow = isStaticMode();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible || staticNow ? 1 : 0,
        transform: visible || staticNow ? 'translate3d(0, 0, 0) scale(1)' : hiddenTransform,
        transition: staticNow
          ? 'none'
          : `opacity 680ms cubic-bezier(0.19, 1, 0.22, 1) ${delayMs}ms, transform 740ms cubic-bezier(0.19, 1, 0.22, 1) ${delayMs}ms`,
        willChange: visible || staticNow ? 'auto' : 'transform, opacity',
      }}
    >
      {children}
    </div>
  );
}

interface InViewStageProps {
  children: ReactNode;
  className?: string;
}

/**
 * Sets data-inview="true" once visible so nested micro-interactions
 * (chat bubbles, installment steps, plugin tiles, connecting lines)
 * animate automatically as the user scrolls down.
 */
export function InViewStage({ children, className = '' }: InViewStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(() => isStaticMode());

  useEffect(() => {
    if (inView) return;
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isStaticMode()) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.2, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView]);

  return (
    <div ref={ref} data-inview={inView || isStaticMode()} className={className}>
      {children}
    </div>
  );
}

/**
 * Ultra-thin fixed scroll progress bar using GPU-only scaleX transform.
 */
export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const staticMode = isStaticMode();

  useEffect(() => {
    if (staticMode) return;
    const bar = barRef.current;
    if (!bar) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [staticMode]);

  if (staticMode) return null;

  return (
    <div
      aria-hidden="true"
      data-floating-chrome="true"
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full origin-left bg-gradient-to-r from-[#54EFB7] via-[#27CE9A] to-[#7364FF]"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}

interface CountUpProps {
  rawValue: string;
}

/**
 * Smoothly animates stat figures like "75%", "6+", "7", "0%" once visible.
 */
export function CountUpStat({ rawValue }: CountUpProps) {
  const match = rawValue.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : rawValue;

  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(rawValue);
  const startedRef = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !match) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || isStaticMode()) {
      setDisplay(rawValue);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 950;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = Math.min(1, (now - start) / duration);
            const eased = 1 - Math.pow(1 - elapsed, 3);
            const current = Math.round(target * eased);
            setDisplay(`${current}${suffix}`);
            if (elapsed < 1) {
              requestAnimationFrame(tick);
            }
          };

          requestAnimationFrame(tick);
          observer.unobserve(node);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rawValue, target, suffix, match]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
