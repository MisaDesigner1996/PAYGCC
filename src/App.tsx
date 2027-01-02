/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { LayoutGrid } from 'lucide-react';
import { CoverPage } from './components/CoverPage';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ClientsAndNumbers } from './components/ClientsAndNumbers';
import { FeatureShowcase } from './components/FeatureShowcase';
import { Testimonials } from './components/Testimonials';
import { ExploreCarousel } from './components/ExploreCarousel';
import { FaqAndReadyCta } from './components/FaqAndReadyCta';
import { Footer } from './components/Footer';
import { Option2 } from './components/Option2';
import { Option3 } from './components/Option3';
import { ContactModal, LegalModal } from './components/Modals';
import { ScrollProgressBar } from './components/MotionPrimitives';
import {
  DESIGN_OPTIONS,
  isDesignOptionId,
  type AppView,
  type DesignOptionId,
} from './data/designOptions';
import { captureCurrentDocument } from './lib/exportDeck';

function readInitialParams() {
  if (typeof window === 'undefined') {
    return {
      view: 'cover' as AppView,
      previewMode: null as 'desktop' | 'mobile' | null,
      captureMode: false,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const rawView = params.get('view');
  const rawPreview = params.get('preview');
  const previewMode: 'desktop' | 'mobile' | null =
    rawPreview === 'desktop' || rawPreview === 'mobile' ? rawPreview : null;
  const captureMode = params.get('capture') === '1';

  const view: AppView = isDesignOptionId(rawView) ? rawView : 'cover';
  return { view, previewMode, captureMode };
}

export default function App() {
  const [{ previewMode, captureMode }] = useState(() => readInitialParams());
  const [activeView, setActiveView] = useState<AppView>(() => readInitialParams().view);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactMode, setContactMode] = useState<'contact' | 'trial'>('contact');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | 'refund' | null>(null);

  const isEmbedded = previewMode !== null || captureMode;

  const openContact = (mode: 'contact' | 'trial' = 'contact') => {
    setContactMode(mode);
    setContactOpen(true);
  };

  // Mark document root for scoped preview / capture CSS rules
  useEffect(() => {
    const rootEl = document.documentElement;
    if (previewMode) {
      rootEl.dataset.previewMode = previewMode;
    } else {
      delete rootEl.dataset.previewMode;
    }

    if (captureMode) {
      rootEl.dataset.captureMode = 'true';
    } else {
      delete rootEl.dataset.captureMode;
    }

    return () => {
      delete rootEl.dataset.previewMode;
      delete rootEl.dataset.captureMode;
    };
  }, [previewMode, captureMode]);

  // Inside off-screen capture iframe (?view=<option>&capture=1), respond to parent capture requests
  useEffect(() => {
    if (!captureMode || activeView === 'cover') return;

    const optionId = activeView;
    const onMessage = async (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const data = event.data;
      if (!data || data.type !== 'PAYGCC_RUN_CAPTURE' || data.optionId !== optionId) {
        return;
      }

      try {
        const result = await captureCurrentDocument();
        window.parent.postMessage(
          {
            type: 'PAYGCC_CAPTURE_RESULT',
            requestId: data.requestId,
            result,
          },
          window.location.origin
        );
      } catch (err) {
        window.parent.postMessage(
          {
            type: 'PAYGCC_CAPTURE_RESULT',
            requestId: data.requestId,
            error: err instanceof Error ? err.message : 'Unable to export page.',
          },
          window.location.origin
        );
      }
    };

    window.addEventListener('message', onMessage);
    window.parent.postMessage(
      { type: 'PAYGCC_CAPTURE_READY', optionId },
      window.location.origin
    );

    return () => window.removeEventListener('message', onMessage);
  }, [captureMode, activeView]);

  // Sync activeView with ?view= query parameter (only for top-level navigation)
  useEffect(() => {
    if (isEmbedded) return;

    const onPopState = () => {
      const next = readInitialParams().view;
      setActiveView(next);
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [isEmbedded]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
        setLegalDoc(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigateTo = (next: AppView) => {
    setActiveView(next);
    setContactOpen(false);
    setLegalDoc(null);
    if (!isEmbedded) {
      const url = new URL(window.location.href);
      if (next === 'cover') {
        url.searchParams.delete('view');
      } else {
        url.searchParams.set('view', next);
      }
      window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const openOption = (id: DesignOptionId) => navigateTo(id);

  if (activeView === 'cover' && !isEmbedded) {
    return <CoverPage onSelectOption={openOption} />;
  }

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      {!isEmbedded && <ScrollProgressBar />}

      {activeView === 'option3' ? (
        <Option3 onOpenContact={openContact} onOpenLegal={setLegalDoc} />
      ) : activeView === 'option2' ? (
        <>
          <Option2 onOpenContact={openContact} />
          <Footer onOpenContact={openContact} onOpenLegal={setLegalDoc} />
        </>
      ) : (
        <>
          <Navbar onOpenContact={openContact} />

          <main>
            <Hero onOpenContact={openContact} />
            <ClientsAndNumbers onOpenContact={openContact} />
            <FeatureShowcase onOpenContact={openContact} />
            <Testimonials />
            <ExploreCarousel onOpenContact={openContact} />
            <FaqAndReadyCta onOpenContact={openContact} />
          </main>

          <Footer onOpenContact={openContact} onOpenLegal={setLegalDoc} />
        </>
      )}

      {/* Subtle floating All Options + Option 1 / Option 2 / Option 3 switcher */}
      {!isEmbedded && (
        <div
          data-floating-chrome="true"
          className="fixed bottom-4 left-3 z-40 sm:bottom-5 sm:left-5"
        >
          <div
            role="group"
            aria-label="Design option switcher"
            className="inline-flex items-center rounded-full border border-slate-200/80 bg-white/95 p-0.5 shadow-[0_10px_28px_rgba(15,23,42,0.16)] backdrop-blur-md sm:p-1"
          >
            <button
              type="button"
              onClick={() => navigateTo('cover')}
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11px] font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-[#111111] whitespace-nowrap cursor-pointer sm:px-3 sm:text-[12px]"
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">All Options</span>
            </button>

            <span className="mx-0.5 h-4 w-px bg-slate-200 sm:mx-1" aria-hidden="true" />

            {DESIGN_OPTIONS.map((opt) => {
              const active = activeView === opt.id;
              const activeClass =
                opt.id === 'option1'
                  ? 'bg-[#314655] text-white'
                  : opt.id === 'option2'
                    ? 'bg-[#0a0b0f] text-[#54EFB7]'
                    : 'bg-[#54EFB7] text-[#0d2f24]';

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => navigateTo(opt.id)}
                  className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer sm:px-3.5 sm:text-[12px] ${
                    active ? activeClass : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {!isEmbedded && (
        <>
          <ContactModal
            open={contactOpen}
            mode={contactMode}
            onClose={() => setContactOpen(false)}
          />

          <LegalModal
            docKey={legalDoc}
            onClose={() => setLegalDoc(null)}
          />
        </>
      )}
    </div>
  );
}
