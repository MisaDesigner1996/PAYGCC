import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { PAYGCC_CLIENTS } from '../data/paygccContent';

interface ClientsCarouselProps {
  theme?: 'light' | 'dark';
  compact?: boolean;
}

const DOT_COUNT = 6;
const TOTAL_ITEMS = PAYGCC_CLIENTS.length;

function getVisibleCount(width: number): number {
  if (width >= 1024) return 5;
  if (width >= 640) return 3;
  return 2;
}

/**
 * Single-row horizontal logo carousel with exactly 6 navigation dots underneath.
 * Smoothly slides across all 17 real PAYGCC client & bank logos so every dot
 * reveals a full, balanced row with no blank gaps.
 */
export function ClientsCarousel({ theme = 'light', compact = false }: ClientsCarouselProps) {
  const [activeDot, setActiveDot] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const viewportRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const isDark = theme === 'dark';

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateCount = () => {
      setVisibleCount(getVisibleCount(window.innerWidth));
    };

    updateCount();
    const ro = new ResizeObserver(updateCount);
    ro.observe(el);
    window.addEventListener('resize', updateCount);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updateCount);
    };
  }, []);

  const maxOffset = Math.max(0, TOTAL_ITEMS - visibleCount);
  const itemWidthPct = 100 / visibleCount;
  const startIndex =
    DOT_COUNT > 1 ? Math.round((activeDot * maxOffset) / (DOT_COUNT - 1)) : 0;
  const translatePct = startIndex * itemWidthPct;

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;

    setActiveDot((prev) => {
      if (delta > 0) return (prev + 1) % DOT_COUNT;
      return (prev - 1 + DOT_COUNT) % DOT_COUNT;
    });
  };

  return (
    <div className="w-full min-w-0">
      {/* Single-row horizontal sliding viewport */}
      <div
        ref={viewportRef}
        className="overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex flex-nowrap items-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
          style={{ transform: `translate3d(-${translatePct}%, 0, 0)` }}
        >
          {PAYGCC_CLIENTS.map((item) => (
            <div
              key={item.name}
              style={{ flex: `0 0 ${itemWidthPct}%` }}
              className={`flex items-center justify-center ${
                compact ? 'px-1.5 py-1.5 sm:px-2' : 'px-3 py-3 sm:px-4'
              }`}
            >
              <div
                className={
                  isDark
                    ? 'flex h-11 w-full max-w-[140px] items-center justify-center rounded-md bg-white/95 px-3 py-1.5 shadow-sm transition-transform duration-200 hover:-translate-y-0.5'
                    : 'flex h-16 w-full max-w-[180px] items-center justify-center rounded-xl px-2 transition-transform duration-200 hover:-translate-y-0.5'
                }
              >
                <img
                  src={item.src}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className={
                    isDark
                      ? 'h-7 w-auto max-w-[112px] object-contain'
                      : `${item.imgClass} max-w-full mix-blend-multiply`
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6 pagination dots underneath */}
      <div
        className="mt-5 flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label="Client and partner logos pagination"
      >
        {Array.from({ length: DOT_COUNT }, (_, idx) => {
          const isActive = idx === activeDot;
          return (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View logo group ${idx + 1} of ${DOT_COUNT}`}
              onClick={() => setActiveDot(idx)}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? isDark
                    ? 'w-7 bg-[#54EFB7]'
                    : 'w-7 bg-[#27CE9A]'
                  : isDark
                    ? 'w-2 bg-white/30 hover:bg-white/60'
                    : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
