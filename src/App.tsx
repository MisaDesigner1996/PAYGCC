/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';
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

const EXPORT_FILES = [
  {
    label: 'Option 1',
    file: 'PAYGCC-Option-1.jpg',
    href: '/exports/paygcc-option-1.jpg',
    meta: '1440 × 8664 · JPG',
  },
  {
    label: 'Option 2',
    file: 'PAYGCC-Option-2.jpg',
    href: '/exports/paygcc-option-2.jpg',
    meta: '1440 × 6679 · JPG',
  },
  {
    label: 'Option 3',
    file: 'PAYGCC-Option-3.jpg',
    href: '/exports/paygcc-option-3.jpg',
    meta: '1440 × 7027 · JPG',
  },
] as const;

export default function App() {
  const [designOption, setDesignOption] = useState<'option1' | 'option2' | 'option3'>('option3');
  const [contactOpen, setContactOpen] = useState(false);
  const [contactMode, setContactMode] = useState<'contact' | 'trial'>('contact');
  const [legalDoc, setLegalDoc] = useState<'privacy' | 'terms' | 'refund' | null>(null);
  const [exportsOpen, setExportsOpen] = useState(false);

  const openContact = (mode: 'contact' | 'trial' = 'contact') => {
    setContactMode(mode);
    setContactOpen(true);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setContactOpen(false);
        setLegalDoc(null);
        setExportsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const switchOption = (next: 'option1' | 'option2' | 'option3') => {
    setDesignOption(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const downloadAllExports = () => {
    EXPORT_FILES.forEach((item, idx) => {
      window.setTimeout(() => {
        const link = document.createElement('a');
        link.href = item.href;
        link.download = item.file;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }, idx * 280);
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      <ScrollProgressBar />
      {designOption === 'option3' ? (
        <Option3 onOpenContact={openContact} onOpenLegal={setLegalDoc} />
      ) : designOption === 'option2' ? (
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

      {/* Subtle floating Option 1 / Option 2 / Option 3 switcher + JPG downloads */}
      <div className="fixed bottom-4 left-3 z-40 sm:bottom-5 sm:left-5">
        {exportsOpen && (
          <div
            role="dialog"
            aria-label="Download pages as JPG"
            className="animate-menu-drop mb-2 w-[248px] rounded-2xl border border-slate-200/90 bg-white/98 p-3 shadow-[0_18px_44px_rgba(15,23,42,0.18)] backdrop-blur-md"
          >
            <div className="flex items-center justify-between pb-2">
              <p className="text-[12px] font-semibold text-[#111111]">Export Pages (JPG)</p>
              <button
                type="button"
                aria-label="Close download menu"
                onClick={() => setExportsOpen(false)}
                className="flex h-6 w-6 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="space-y-1.5">
              {EXPORT_FILES.map((item) => (
                <a
                  key={item.file}
                  href={item.href}
                  download={item.file}
                  className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-left transition-colors hover:border-[#54EFB7] hover:bg-[#EEFBF5]"
                >
                  <div>
                    <p className="text-[12px] font-semibold text-[#111111]">{item.label}</p>
                    <p className="text-[10px] text-slate-500">{item.meta}</p>
                  </div>
                  <Download className="h-3.5 w-3.5 text-[#1CB98A]" />
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={downloadAllExports}
              className="mt-2.5 flex h-[34px] w-full items-center justify-center gap-1.5 rounded-full bg-[#111111] text-[11.5px] font-semibold text-white transition-colors hover:bg-[#314655] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download All (3 JPGs)</span>
            </button>
          </div>
        )}

        <div
          role="group"
          aria-label="Design option switcher"
          className="inline-flex items-center rounded-full border border-slate-200/80 bg-white/95 p-0.5 shadow-[0_10px_28px_rgba(15,23,42,0.16)] backdrop-blur-md sm:p-1"
        >
          <button
            type="button"
            onClick={() => switchOption('option1')}
            className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer sm:px-3.5 sm:text-[12px] ${
              designOption === 'option1'
                ? 'bg-[#314655] text-white'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Option 1
          </button>
          <button
            type="button"
            onClick={() => switchOption('option2')}
            className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer sm:px-3.5 sm:text-[12px] ${
              designOption === 'option2'
                ? 'bg-[#0a0b0f] text-[#54EFB7]'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Option 2
          </button>
          <button
            type="button"
            onClick={() => switchOption('option3')}
            className={`rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-all duration-200 whitespace-nowrap cursor-pointer sm:px-3.5 sm:text-[12px] ${
              designOption === 'option3'
                ? 'bg-[#54EFB7] text-[#0d2f24]'
                : 'text-slate-600 hover:text-slate-950'
            }`}
          >
            Option 3
          </button>
          <span className="mx-0.5 h-4 w-px bg-slate-200 sm:mx-1" aria-hidden="true" />
          <button
            type="button"
            aria-label="Download pages as JPG"
            aria-expanded={exportsOpen}
            onClick={() => setExportsOpen((prev) => !prev)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer sm:px-3 sm:text-[12px] ${
              exportsOpen
                ? 'bg-[#7364FF] text-white'
                : 'text-slate-700 hover:bg-slate-100 hover:text-[#111111]'
            }`}
          >
            <Download className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">JPG</span>
          </button>
        </div>
      </div>

      <ContactModal
        open={contactOpen}
        mode={contactMode}
        onClose={() => setContactOpen(false)}
      />

      <LegalModal
        docKey={legalDoc}
        onClose={() => setLegalDoc(null)}
      />
    </div>
  );
}
