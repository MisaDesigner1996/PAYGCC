import { useEffect, useRef, useState } from 'react';
import type { DesignOptionId } from '../data/designOptions';

interface DeviceMockupProps {
  optionId: DesignOptionId;
  optionLabel: string;
  onOpen: (id: DesignOptionId) => void;
}

const DESKTOP_W = 1440;
const DESKTOP_H = 900;
const MOBILE_W = 390;
const MOBILE_H = 844;

/**
 * Renders a realistic laptop + overlapping smartphone pair whose screens hold
 * isolated same-origin preview iframes scaled precisely via ResizeObserver.
 */
export function DeviceMockup({ optionId, optionLabel, onOpen }: DeviceMockupProps) {
  const laptopScreenRef = useRef<HTMLDivElement>(null);
  const phoneScreenRef = useRef<HTMLDivElement>(null);
  const [laptopScale, setLaptopScale] = useState(0.35);
  const [phoneScale, setPhoneScale] = useState(0.28);

  useEffect(() => {
    const laptopEl = laptopScreenRef.current;
    const phoneEl = phoneScreenRef.current;
    if (!laptopEl && !phoneEl) return;

    const update = () => {
      if (laptopEl) {
        const w = laptopEl.getBoundingClientRect().width;
        if (w > 0) setLaptopScale(w / DESKTOP_W);
      }
      if (phoneEl) {
        const w = phoneEl.getBoundingClientRect().width;
        if (w > 0) setPhoneScale(w / MOBILE_W);
      }
    };

    update();
    const ro = new ResizeObserver(update);
    if (laptopEl) ro.observe(laptopEl);
    if (phoneEl) ro.observe(phoneEl);
    window.addEventListener('resize', update);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  const desktopSrc = `/?view=${optionId}&preview=desktop`;
  const mobileSrc = `/?view=${optionId}&preview=mobile`;

  return (
    <button
      type="button"
      onClick={() => onOpen(optionId)}
      aria-label={`Open ${optionLabel} live preview`}
      className="group relative block w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A1A1A]/40 focus-visible:ring-offset-4 focus-visible:ring-offset-[#F6F4EF] rounded-2xl"
    >
      <div className="relative pb-6 pr-3 pt-1 sm:pb-7 sm:pr-5">
        {/* Soft ambient ground shadow underneath the laptop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 left-[4%] right-[8%] h-6 rounded-full bg-black/[0.16] blur-xl transition-opacity duration-300 group-hover:opacity-80"
        />

        {/* Desktop Laptop Chassis */}
        <div className="relative mx-auto w-[92%] ml-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1">
          {/* Dark Display Lid */}
          <div className="relative rounded-t-[12px] bg-gradient-to-b from-[#2A2D33] via-[#181A1F] to-[#111216] p-[2.1%] pb-[1.8%] shadow-[0_18px_42px_rgba(15,23,42,0.18)] ring-1 ring-white/10 sm:rounded-t-[16px]">
            {/* Tiny webcam dot */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[1.15%] h-[4px] w-[4px] -translate-x-1/2 rounded-full bg-[#3A404B] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.12)] sm:h-[5px] sm:w-[5px]"
            />

            {/* Scaled 1440x900 Viewport */}
            <div
              ref={laptopScreenRef}
              className="relative aspect-[1440/900] w-full overflow-hidden rounded-[4px] bg-white sm:rounded-[6px]"
            >
              <iframe
                src={desktopSrc}
                title={`${optionLabel} desktop preview`}
                loading="lazy"
                tabIndex={-1}
                scrolling="no"
                className="pointer-events-none absolute left-0 top-0 border-0 bg-white"
                style={{
                  width: `${DESKTOP_W}px`,
                  height: `${DESKTOP_H}px`,
                  transform: `scale(${laptopScale})`,
                  transformOrigin: 'top left',
                }}
              />
            </div>
          </div>

          {/* Tapered Metallic Base + Thumb Notch */}
          <div className="relative -mx-[3.4%] h-[11px] rounded-b-[10px] rounded-t-[2px] bg-gradient-to-b from-[#E3E5E9] via-[#C9CDD4] to-[#9DA3AC] shadow-[0_8px_18px_rgba(15,23,42,0.18)] sm:h-[14px] sm:rounded-b-[12px]">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[1.5px] bg-white/75"
            />
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-0 h-[4.5px] w-[14%] -translate-x-1/2 rounded-b-[5px] bg-gradient-to-b from-[#9CA2AB] to-[#B7BCC4] shadow-inner sm:h-[5.5px]"
            />
          </div>
        </div>

        {/* Overlapping Smartphone Mockup (bottom-right corner) */}
        <div
          className="absolute bottom-1 right-0 z-10 w-[23%] min-w-[78px] max-w-[128px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 sm:bottom-2"
        >
          {/* Phone bezel */}
          <div className="relative rounded-[18px] bg-gradient-to-b from-[#2B2D34] via-[#17191D] to-[#111216] p-[4.5%] shadow-[0_24px_48px_rgba(15,23,42,0.34),0_4px_12px_rgba(15,23,42,0.2)] ring-1 ring-white/25 sm:rounded-[22px]">
            {/* Scaled 390x844 Viewport */}
            <div
              ref={phoneScreenRef}
              className="relative aspect-[390/844] w-full overflow-hidden rounded-[13px] bg-white sm:rounded-[16px]"
            >
              <iframe
                src={mobileSrc}
                title={`${optionLabel} mobile preview`}
                loading="lazy"
                tabIndex={-1}
                scrolling="no"
                className="pointer-events-none absolute left-0 top-0 border-0 bg-white"
                style={{
                  width: `${MOBILE_W}px`,
                  height: `${MOBILE_H}px`,
                  transform: `scale(${phoneScale})`,
                  transformOrigin: 'top left',
                }}
              />

              {/* Subtle Dynamic Island Notch */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[2.2%] z-10 h-[5.5%] w-[31%] -translate-x-1/2 rounded-full bg-[#111216] shadow-xs"
              />

              {/* Bottom Home Indicator */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[2%] left-1/2 z-10 h-[3px] w-[36%] -translate-x-1/2 rounded-full bg-[#111216]/35"
              />
            </div>
          </div>
        </div>
      </div>
    </button>
  );
}
