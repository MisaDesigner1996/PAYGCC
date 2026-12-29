import { ArrowRight, CheckCircle2, CreditCard, Layers, Lock, MessageSquare, Shield, Smartphone, Wifi } from 'lucide-react';
import { InViewStage, Reveal } from './MotionPrimitives';

interface FeatureShowcaseProps {
  onOpenContact: (mode?: 'contact' | 'trial') => void;
}

function LearnMoreLink({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group mt-7 inline-flex items-center gap-2 font-display text-[14.5px] font-normal text-[#222222] transition-colors hover:text-[#1CB98A] cursor-pointer"
    >
      <span>Learn more</span>
      <span className="inline-flex items-center text-[#1FB98B]">
        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
        <span className="ml-0.5 h-3.5 w-[1.5px] bg-[#1FB98B] transition-transform duration-200 group-hover:scale-y-125" />
      </span>
    </button>
  );
}

/**
 * Exact visual rhythm of Telr's 7 alternating feature rows,
 * incorporating ALL THREE original extracted PAYGCC illustrations
 * (ill-hero-pay.png, ill-balloon.png, ill-phone-solution.png) with
 * fluid scroll-triggered, ambient, and interactive animations.
 */
export function FeatureShowcase({ onOpenContact }: FeatureShowcaseProps) {
  const openContact = () => onOpenContact('contact');

  return (
    <section id="features" className="overflow-hidden bg-white py-12 lg:py-16">
      <div className="mx-auto max-w-[1100px] space-y-24 px-5 sm:px-8 lg:space-y-28">
        {/* ROW 1 — Image Left | Text Right: Original PAYGCC hand-with-phone & card rails */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" className="flex justify-center lg:col-span-6">
            <div className="group relative flex aspect-[1.08/1] w-full max-w-[430px] items-center justify-center rounded-[42px] bg-gradient-to-br from-[#54EFB7] via-[#27CE9A] to-[#129E76] p-6 shadow-[0_18px_45px_rgba(39,206,154,0.2)] transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(39,206,154,0.28)] sm:p-8">
              <div
                aria-hidden="true"
                className="animate-phone-halo pointer-events-none absolute inset-10 rounded-full bg-white/25 blur-2xl"
              />
              <InViewStage className="relative w-full">
                <div className="card-sheen animate-float-soft flex w-full items-center justify-center rounded-[26px] bg-white px-4 py-6 shadow-[0_20px_44px_rgba(0,0,0,0.12)] transition-transform duration-300 group-hover:scale-[1.02] sm:px-6 sm:py-8">
                  <img
                    src="/assets/paygcc/ill-hero-pay.png"
                    alt="PAYGCC mobile payment illustration showing BENEFIT, Visa, Mastercard, and mada"
                    referrerPolicy="no-referrer"
                    className="inview-item h-auto w-full max-w-[330px] object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                    style={{ transitionDelay: '100ms' }}
                  />
                </div>
              </InViewStage>
            </div>
          </Reveal>

          <Reveal direction="right" delayMs={100} className="text-center lg:col-span-6 lg:text-left">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#54EFB7]/25 text-[#1CB98A] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 lg:mx-0">
              <Layers className="h-6 w-6" />
            </div>
            <h2 className="telr-heading text-[clamp(2rem,3.2vw,2.65rem)] leading-[1.18] text-[#111111]">
              Quick &amp; Easy Setup
            </h2>
            <p className="telr-body mx-auto mt-4 max-w-md text-[15.5px] leading-[1.68] lg:mx-0">
              Our process is virtually seamless, so as not to interrupt the flow of business and
              ensure that you will not face any disconnections from your customers while migrating
              your payment system to PAYGCC.
            </p>
            <LearnMoreLink onClick={openContact} />
          </Reveal>
        </div>

        {/* ROW 2 — Text Left | Image Right: Original PAYGCC purple hot-air balloon */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" delayMs={100} className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#7364FF]/15 text-[#7364FF] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 lg:mx-0">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h2 className="telr-heading text-[clamp(2rem,3.2vw,2.65rem)] leading-[1.18] text-[#111111]">
              One Time Fees, No more expensive percentage per sale
            </h2>
            <p className="telr-body mx-auto mt-4 max-w-md text-[15.5px] leading-[1.68] lg:mx-0">
              No need to mess around with multiple contracts or fluctuating fees. We made things
              simple by asking you to sign directly with your local bank and we will connect your
              payment gateway directly with your bank account. One contract one service has it all.
            </p>
            <LearnMoreLink onClick={openContact} />
          </Reveal>

          <Reveal direction="right" className="order-1 flex justify-center lg:order-2 lg:col-span-6">
            <div className="group relative flex aspect-[1.08/1] w-full max-w-[430px] flex-col items-center justify-center overflow-hidden rounded-[42px] bg-gradient-to-br from-[#F3F1FF] via-[#E5E0FF] to-[#D8FFF1] p-8 shadow-[0_18px_45px_rgba(115,100,255,0.16)] transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(115,100,255,0.24)]">
              <img
                src="/assets/paygcc/ill-balloon.png"
                alt="One Time Fees hot air balloon illustration"
                referrerPolicy="no-referrer"
                className="animate-float-gentle h-[230px] w-auto object-contain drop-shadow-[0_16px_24px_rgba(115,100,255,0.22)] transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-105"
              />
              <div className="card-sheen card-sheen-slow mt-4 inline-flex items-center gap-3 rounded-xl bg-white px-5 py-2.5 shadow-[0_10px_24px_rgba(15,23,42,0.08)] transition-transform duration-300 group-hover:-translate-y-0.5">
                <span className="font-display text-sm font-bold text-[#7364FF]">0% Extra Fee</span>
                <span aria-hidden="true" className="h-4 w-[1px] bg-slate-200" />
                <span className="font-display text-xs font-medium text-[#314655]">Direct to Bank</span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* ROW 3 — Image Left | Text Right (Secure & Private — card sheen + pulsing lock ring + NFC ping) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" className="flex justify-center lg:col-span-6">
            <InViewStage className="w-full max-w-[430px]">
              <div className="group relative flex min-h-[290px] w-full items-center justify-center overflow-hidden rounded-[34px] bg-gradient-to-br from-[#54EFB7] via-[#27CE9A] to-[#119973] p-5 shadow-[0_18px_45px_rgba(39,206,154,0.2)] transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(39,206,154,0.28)] sm:aspect-[1.08/1] sm:rounded-[42px] sm:p-8">
                {/* Stylized floating bank card with metallic sheen sweep */}
                <div
                  className="inview-item card-sheen animate-float-soft relative mt-8 w-full max-w-[260px] rounded-2xl bg-gradient-to-br from-white/95 to-[#E9F9F3] p-5 shadow-[0_20px_40px_rgba(0,0,0,0.14)] transition-transform duration-300 group-hover:-translate-y-1 sm:mt-10 sm:max-w-[290px] sm:-translate-x-4"
                  style={{ transitionDelay: '80ms' }}
                >
                  <div className="flex items-center justify-between">
                    <div className="h-8 w-10 rounded-md bg-gradient-to-br from-[#7364FF]/70 to-[#54EFB7]/90 shadow-inner" />
                    <Wifi className="animate-wave-ping h-5 w-5 rotate-90 text-slate-500" />
                  </div>
                  <p className="mt-8 font-display text-[16px] font-semibold tracking-widest text-[#314655] sm:mt-10 sm:text-[17px]">
                    3455 3456
                  </p>
                  <p className="mt-1 text-[10px] font-medium text-slate-500">Direct Bank Account</p>
                </div>

                {/* Floating lock badge with pulsing security halo */}
                <div
                  className="inview-item animate-float-gentle absolute right-5 top-5 sm:right-10 sm:top-12"
                  style={{ transitionDelay: '220ms' }}
                >
                  <span
                    aria-hidden="true"
                    className="animate-lock-ring absolute inset-0 rounded-full bg-white/70"
                  />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1CB98A] shadow-[0_12px_28px_rgba(0,0,0,0.16)] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6 sm:h-16 sm:w-16">
                    <Lock className="h-5 w-5 sm:h-7 sm:w-7" />
                  </div>
                </div>
              </div>
            </InViewStage>
          </Reveal>

          <Reveal direction="right" delayMs={100} className="text-center lg:col-span-6 lg:text-left">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#54EFB7]/25 text-[#1CB98A] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 lg:mx-0">
              <Shield className="h-6 w-6" />
            </div>
            <h2 className="telr-heading text-[clamp(2rem,3.2vw,2.65rem)] leading-[1.18] text-[#111111]">
              Secure
            </h2>
            <p className="telr-body mx-auto mt-4 max-w-md text-[15.5px] leading-[1.68] lg:mx-0">
              We ensure that your data remains completely private and secure. PAYGCC connects
              directly with all payment gateways in Bahrain to protect debit and credit card
              transactions across the country.
            </p>
            <LearnMoreLink onClick={openContact} />
          </Reveal>
        </div>

        {/* ROW 4 — Text Left | Image Right (Online Invoicing SMS & Email — sequential chat bubbles) */}
        <div id="about" className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" delayMs={100} className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#54EFB7]/25 text-[#1CB98A] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 lg:mx-0">
              <MessageSquare className="h-6 w-6" />
            </div>
            <h2 className="telr-heading text-[clamp(2rem,3.2vw,2.65rem)] leading-[1.18] text-[#111111]">
              About PAYGCC Invoicing
            </h2>
            <p className="telr-body mx-auto mt-4 max-w-md text-[15.5px] leading-[1.68] lg:mx-0">
              PAYGCC is an online invoicing system for businesses to manage their payments by
              sending links to their clients via SMS &amp; EMAIL. Parents and schools can instantly
              register online, pay or collect school fees from anywhere &amp; manage records easily.
            </p>
            <LearnMoreLink onClick={openContact} />
          </Reveal>

          <Reveal direction="right" className="order-1 flex justify-center lg:order-2 lg:col-span-6">
            <InViewStage className="w-full max-w-[430px]">
              <div className="group flex aspect-[1.08/1] w-full items-center justify-center rounded-[42px] bg-gradient-to-br from-[#27CE9A] via-[#1DB385] to-[#314655] p-8 shadow-[0_18px_45px_rgba(39,206,154,0.2)] transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(39,206,154,0.28)]">
                <div className="animate-float-soft w-full max-w-[300px] space-y-3 rounded-2xl bg-white p-5 shadow-[0_18px_40px_rgba(0,0,0,0.16)] transition-transform duration-300 group-hover:scale-[1.02]">
                  <div
                    className="inview-item-left rounded-xl bg-[#F4F6F8] p-3 text-left text-[12px] text-[#334155] transition-transform duration-200 hover:translate-x-0.5"
                    style={{ transitionDelay: '100ms' }}
                  >
                    <p className="font-semibold text-[#111827]">Client</p>
                    <p className="mt-0.5">Hello, please send the invoice link for my order.</p>
                  </div>
                  <div
                    className="inview-item-right rounded-xl bg-[#54EFB7]/25 p-3 text-left text-[12px] text-[#111827] transition-transform duration-200 hover:-translate-x-0.5"
                    style={{ transitionDelay: '300ms' }}
                  >
                    <p className="font-semibold text-[#128965]">PAYGCC Invoice</p>
                    <p className="mt-0.5">Here is your secure payment link via SMS &amp; Email:</p>
                    <button
                      type="button"
                      onClick={openContact}
                      className="animate-link-glow card-sheen card-sheen-slow mt-2 block w-full rounded-lg bg-white px-3 py-2 text-left font-display text-[11px] font-semibold text-[#7364FF] transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                    >
                      paygcc.com/invoice/INV-4092
                    </button>
                  </div>
                </div>
              </div>
            </InViewStage>
          </Reveal>
        </div>

        {/* ROW 5 — Image Left | Text Right (Alternative Financing — animated BNPL timeline) */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" className="flex justify-center lg:col-span-6">
            <InViewStage className="w-full max-w-[430px]">
              <div className="group flex aspect-[1.08/1] w-full items-center justify-center rounded-[42px] bg-gradient-to-br from-[#54EFB7] via-[#34D8A7] to-[#7364FF] p-8 shadow-[0_18px_45px_rgba(115,100,255,0.18)] transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(115,100,255,0.26)]">
                <div className="animate-float-soft w-full max-w-[290px] rounded-2xl bg-white p-5 shadow-[0_18px_40px_rgba(0,0,0,0.14)] transition-transform duration-300 group-hover:scale-[1.02]">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                    <div>
                      <p className="font-display text-[11px] font-semibold text-[#111827]">
                        4 installments · free payment
                      </p>
                      <p className="text-[10px] text-slate-500">PAYGCC special financing</p>
                    </div>
                    <span className="rounded bg-[#7364FF]/15 px-2 py-1 font-display text-[10px] font-bold text-[#7364FF]">
                      BNPL
                    </span>
                  </div>
                  <div className="relative mt-4 space-y-3 text-[11px]">
                    {/* Vertical timeline connector draws smoothly on scroll */}
                    <span
                      aria-hidden="true"
                      className="inview-line pointer-events-none absolute bottom-4 left-[4px] top-4 w-[2px] rounded-full bg-gradient-to-b from-[#1FB98B] via-[#54EFB7] to-slate-200"
                    />
                    {[
                      { step: 'Today', status: 'Payment completed', amount: 'BHD 30.750', done: true },
                      { step: 'In 1 month', status: 'Next payment', amount: 'BHD 30.750', done: false },
                      { step: 'In 2 months', status: 'Scheduled', amount: 'BHD 30.750', done: false },
                      { step: 'In 3 months', status: 'Final payment', amount: 'BHD 30.750', done: false },
                    ].map((item, idx) => (
                      <div
                        key={item.step}
                        className="inview-item relative flex items-center justify-between rounded-lg px-1 py-0.5 transition-all duration-200 hover:translate-x-1 hover:bg-slate-50"
                        style={{ transitionDelay: `${120 + idx * 120}ms` }}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className="relative flex h-2.5 w-2.5 shrink-0 items-center justify-center">
                            {item.done && (
                              <span
                                aria-hidden="true"
                                className="animate-dot-halo absolute inset-0 rounded-full bg-[#1FB98B]"
                              />
                            )}
                            <span
                              className={`relative h-2.5 w-2.5 rounded-full ${
                                item.done ? 'bg-[#1FB98B]' : 'border-2 border-[#1FB98B] bg-white'
                              }`}
                            />
                          </span>
                          <div>
                            <p className="font-semibold text-[#111827]">{item.step}</p>
                            <p className="text-[10px] text-slate-500">{item.status}</p>
                          </div>
                        </div>
                        <span className="font-display font-semibold text-[#314655]">{item.amount}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </InViewStage>
          </Reveal>

          <Reveal direction="right" delayMs={100} className="text-center lg:col-span-6 lg:text-left">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#54EFB7]/25 text-[#1CB98A] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 lg:mx-0">
              <CreditCard className="h-6 w-6" />
            </div>
            <h2 className="telr-heading text-[clamp(2rem,3.2vw,2.65rem)] leading-[1.18] text-[#111111]">
              Alternative Financing
            </h2>
            <p className="telr-body mx-auto mt-4 max-w-md text-[15.5px] leading-[1.68] lg:mx-0">
              Offer your customers the chance to buy now and pay later through PAYGCC special
              financing feature.
            </p>
            <LearnMoreLink onClick={openContact} />
          </Reveal>
        </div>

        {/* ROW 6 — Text Left | Image Right: Original PAYGCC mint smartphone with halo */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" delayMs={100} className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#54EFB7]/25 text-[#1CB98A] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 lg:mx-0">
              <Smartphone className="h-6 w-6" />
            </div>
            <h2 className="telr-heading text-[clamp(2rem,3.2vw,2.65rem)] leading-[1.18] text-[#111111]">
              Upgraded Checkout Experience
            </h2>
            <p className="telr-body mx-auto mt-4 max-w-md text-[15.5px] leading-[1.68] lg:mx-0">
              PAYGCC ensures that your site is equipped for preparing payments at all times that
              permits your clients to pay anywhere and anytime.
            </p>
            <InViewStage className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-4 border-t border-slate-100 pt-5 text-left lg:mx-0">
              <div
                className="inview-item transition-transform duration-200 hover:-translate-y-0.5"
                style={{ transitionDelay: '80ms' }}
              >
                <p className="font-display text-xs font-bold text-[#7364FF]">Easy</p>
                <p className="mt-1 text-[11.5px] leading-snug text-[#5c6670]">
                  Instant online registration for free.
                </p>
              </div>
              <div
                className="inview-item transition-transform duration-200 hover:-translate-y-0.5"
                style={{ transitionDelay: '180ms' }}
              >
                <p className="font-display text-xs font-bold text-[#1CB98A]">Secure</p>
                <p className="mt-1 text-[11.5px] leading-snug text-[#5c6670]">
                  Data stays private and protected.
                </p>
              </div>
              <div
                className="inview-item transition-transform duration-200 hover:-translate-y-0.5"
                style={{ transitionDelay: '280ms' }}
              >
                <p className="font-display text-xs font-bold text-[#7364FF]">Convenient</p>
                <p className="mt-1 text-[11.5px] leading-snug text-[#5c6670]">
                  Collect fees &amp; manage records anywhere.
                </p>
              </div>
            </InViewStage>
          </Reveal>

          <Reveal direction="right" className="order-1 flex justify-center lg:order-2 lg:col-span-6">
            <InViewStage className="w-full max-w-[430px]">
              <div className="group relative flex min-h-[290px] w-full items-center justify-center overflow-hidden rounded-[34px] bg-gradient-to-br from-[#54EFB7]/35 via-[#27CE9A]/25 to-[#7364FF]/15 p-5 shadow-[0_18px_45px_rgba(39,206,154,0.16)] transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(39,206,154,0.24)] sm:aspect-[1.08/1] sm:rounded-[42px] sm:p-8">
                <div
                  aria-hidden="true"
                  className="animate-phone-halo pointer-events-none absolute h-56 w-56 rounded-full bg-[#54EFB7]/35 blur-3xl"
                />
                <img
                  src="/assets/paygcc/ill-phone-solution.png"
                  alt="Online Business Payment Solution phone illustration with PrestaShop, Magento, OpenCart, Shopify, and WooCommerce"
                  referrerPolicy="no-referrer"
                  className="inview-item animate-float-gentle relative z-10 h-[270px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.16)] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03] sm:h-[340px] lg:h-[365px]"
                  style={{ transitionDelay: '100ms' }}
                />
              </div>
            </InViewStage>
          </Reveal>
        </div>

        {/* ROW 7 — Image Left | Text Right (Multiple ways to integrate — cascading plugin tiles) */}
        <div id="plugins" className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal direction="left" className="flex justify-center lg:col-span-6">
            <InViewStage className="w-full max-w-[430px]">
              <div className="group flex min-h-[290px] w-full items-center justify-center rounded-[34px] bg-gradient-to-br from-[#54EFB7] via-[#27CE9A] to-[#7364FF]/80 p-5 shadow-[0_18px_45px_rgba(39,206,154,0.2)] transition-shadow duration-300 hover:shadow-[0_26px_60px_rgba(115,100,255,0.25)] sm:aspect-[1.08/1] sm:rounded-[42px] sm:p-8">
                <div className="animate-float-soft w-full max-w-[295px] rounded-2xl bg-white p-4 shadow-[0_18px_40px_rgba(0,0,0,0.14)] transition-transform duration-300 group-hover:scale-[1.02] sm:p-5">
                  <p className="mb-3 text-center font-display text-[12.5px] font-semibold text-[#314655]">
                    E-commerce platform
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                    {[
                      'Shopify',
                      'Magento',
                      'OpenCart',
                      'WooCommerce',
                      'PrestaShop',
                      'WordPress',
                      'Joomla',
                      'Custom API ERP',
                    ].map((plugin, idx) => (
                      <div
                        key={plugin}
                        className="inview-item flex h-10 items-center justify-center rounded-lg border border-slate-100 bg-[#F7F8F9] px-1.5 text-center font-display text-[10px] font-semibold leading-tight text-[#314655] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#26C896] hover:bg-white hover:text-[#1CB98A] hover:shadow-[0_6px_14px_rgba(39,206,154,0.14)] sm:px-2 sm:text-[11px]"
                        style={{ transitionDelay: `${80 + idx * 55}ms` }}
                      >
                        {plugin}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </InViewStage>
          </Reveal>

          <Reveal direction="right" delayMs={100} className="text-center lg:col-span-6 lg:text-left">
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#54EFB7]/25 text-[#1CB98A] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 lg:mx-0">
              <Layers className="h-6 w-6" />
            </div>
            <h2 className="telr-heading text-[clamp(2rem,3.2vw,2.65rem)] leading-[1.18] text-[#111111]">
              Multiple ways to integrate
            </h2>
            <p className="telr-body mx-auto mt-4 max-w-md text-[15.5px] leading-[1.68] lg:mx-0">
              Integrate PAYGCC Payment Gateway easily into Joomla, Magento, Custom API ERP,
              Opencart, WordPress, WooCommerce, Shopify, or PrestaShop.
            </p>
            <LearnMoreLink onClick={openContact} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
