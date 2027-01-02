import { useState } from 'react';
import { ArrowUpRight, Download, FileText, X } from 'lucide-react';
import { PaygccLogo } from './BrandAssets';
import { DeviceMockup } from './DeviceMockup';
import {
  DESIGN_OPTIONS,
  type DesignOptionId,
  type DesignOptionMeta,
} from '../data/designOptions';
import {
  exportAllJpgs,
  exportAllPdfDeck,
  exportOptionJpg,
  exportOptionPdf,
  type ExportProgress,
} from '../lib/exportDeck';

interface CoverPageProps {
  onSelectOption: (id: DesignOptionId) => void;
}

export function CoverPage({ onSelectOption }: CoverPageProps) {
  const [progress, setProgress] = useState<ExportProgress | null>(null);
  const [error, setError] = useState<string | null>(null);
  const isExporting = progress !== null;

  const runExport = async (task: () => Promise<void>) => {
    if (isExporting) return;
    setError(null);
    setProgress({ label: 'Preparing export…', percent: 10 });
    try {
      await task();
      window.setTimeout(() => setProgress(null), 650);
    } catch (err) {
      setProgress(null);
      setError(
        err instanceof Error && err.message
          ? err.message
          : 'Export failed. Please try again.'
      );
    }
  };

  const handleOptionJpg = (opt: DesignOptionMeta) =>
    runExport(() => exportOptionJpg(opt, setProgress));

  const handleOptionPdf = (opt: DesignOptionMeta) =>
    runExport(() => exportOptionPdf(opt, setProgress));

  const handleAllJpgs = () =>
    runExport(() => exportAllJpgs(DESIGN_OPTIONS, setProgress));

  const handleAllPdf = () =>
    runExport(() => exportAllPdfDeck(DESIGN_OPTIONS, setProgress));

  return (
    <main
      className="min-h-screen bg-[#F6F4EF] px-5 py-14 text-[#1A1A1A] sm:px-8 sm:py-20 lg:px-12"
      style={{ fontFamily: 'var(--font-opt2-sans)' }}
    >
      <div className="mx-auto max-w-[1260px]">
        {/* Centered minimal presentation cover lockup */}
        <div className="flex flex-col items-center text-center">
          <PaygccLogo className="h-9 w-auto" showWordmark />

          <h1
            className="mt-6 text-[clamp(2.35rem,4.4vw,3.65rem)] font-medium leading-[1.06] tracking-[-0.03em] text-[#181818] [text-wrap:balance]"
            style={{ fontFamily: 'var(--font-opt2-serif)' }}
          >
            Homepage Options
          </h1>

          <div className="mt-6 flex items-center justify-center gap-2.5">
            <button
              type="button"
              disabled={isExporting}
              onClick={handleAllPdf}
              className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-full bg-[#181818] px-5 text-[12.5px] font-medium text-white transition-colors hover:bg-[#314655] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>All PDF</span>
            </button>

            <button
              type="button"
              disabled={isExporting}
              onClick={handleAllJpgs}
              className="inline-flex h-[38px] items-center justify-center gap-1.5 rounded-full border border-black/15 bg-white px-5 text-[12.5px] font-medium text-[#181818] transition-colors hover:border-[#181818]/40 hover:bg-[#FBFAF7] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>All JPGs</span>
            </button>
          </div>

          {/* Minimal inline progress bar — visible only during export */}
          {progress && (
            <div
              role="status"
              aria-live="polite"
              className="mt-5 w-full max-w-[280px]"
            >
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-black/10">
                <div
                  className="h-full rounded-full bg-[#1CB98A] transition-[width] duration-300 ease-out"
                  style={{ width: `${Math.min(100, Math.max(8, progress.percent))}%` }}
                />
              </div>
              <p className="mt-2 text-[11.5px] font-medium text-[#6C675E]">
                {progress.label}
              </p>
            </div>
          )}

          {/* Dismissible inline error message — visible only on failure */}
          {error && (
            <div
              role="alert"
              className="mt-5 inline-flex max-w-md items-center gap-2.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-1.5 text-[12px] text-rose-700"
            >
              <span>{error}</span>
              <button
                type="button"
                aria-label="Dismiss error"
                onClick={() => setError(null)}
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full hover:bg-rose-100 cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>

        {/* Balanced 2-column desktop grid of live laptop + smartphone mockups */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-16 lg:gap-x-14 lg:gap-y-16">
          {DESIGN_OPTIONS.map((opt, idx) => {
            const isOddLast =
              DESIGN_OPTIONS.length % 2 === 1 && idx === DESIGN_OPTIONS.length - 1;
            return (
              <article
                key={opt.id}
                className={
                  isOddLast
                    ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-1.25rem)] lg:w-[calc(50%-1.75rem)]'
                    : ''
                }
              >
                <DeviceMockup
                  optionId={opt.id}
                  optionLabel={opt.label}
                  onOpen={onSelectOption}
                />

                {/* Single hairline divider + one clean metadata/action row */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-black/10 pt-3.5">
                  <div className="flex min-w-0 items-center gap-2 text-[13px] leading-none">
                    <span className="shrink-0 font-medium text-[#8A857C] tabular-nums">
                      {opt.number}
                    </span>
                    <span className="shrink-0 font-semibold text-[#181818]">
                      {opt.label}
                    </span>
                    <span className="shrink-0 text-[#B4AFA5]" aria-hidden="true">
                      ·
                    </span>
                    <span className="truncate text-[#5E5A53]">{opt.title}</span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSelectOption(opt.id)}
                      className="inline-flex h-[32px] items-center justify-center gap-1 rounded-full bg-[#181818] px-3 text-[11.5px] font-medium text-white transition-colors hover:bg-[#314655] whitespace-nowrap cursor-pointer"
                    >
                      <span>Open</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </button>

                    <button
                      type="button"
                      disabled={isExporting}
                      onClick={() => handleOptionJpg(opt)}
                      className="inline-flex h-[32px] items-center justify-center rounded-full border border-black/15 bg-white px-3 text-[11.5px] font-medium text-[#181818] transition-colors hover:border-[#181818]/40 hover:bg-[#FBFAF7] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap cursor-pointer"
                    >
                      JPG
                    </button>

                    <button
                      type="button"
                      disabled={isExporting}
                      onClick={() => handleOptionPdf(opt)}
                      className="inline-flex h-[32px] items-center justify-center rounded-full border border-black/15 bg-white px-3 text-[11.5px] font-medium text-[#181818] transition-colors hover:border-[#181818]/40 hover:bg-[#FBFAF7] disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap cursor-pointer"
                    >
                      PDF
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
