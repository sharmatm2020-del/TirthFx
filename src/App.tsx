import { useState } from 'react';
import {
  CallbackForm,
  CallbackModal,
  InstitutionalModal,
  SearchModal,
} from './components/AccountModals';
import { BrandImage } from './components/BrandImage';
import { DemoPlatformModal } from './components/DemoPlatformModal';
import { Navbar } from './components/Navbar';
import {
  AllSpreadsModal,
  EducationModal,
  InsightsModal,
  LegalModal,
  ProductModal,
} from './components/ResourceModals';
import { SpreadsSection } from './components/SpreadsSection';
import {
  FAQ_ITEMS,
  OPEN_ACCOUNT_URL,
  PLATFORM_FEATURES,
  REASONS_TO_TRADE,
  RELATED_PRODUCTS,
  STITCH_IMAGES,
  type MultiAssetProduct,
} from './data/forexData';

export default function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [institutionalOpen, setInstitutionalOpen] = useState(false);
  const [callbackOpen, setCallbackOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);
  const [demoPair, setDemoPair] = useState('EURUSD');
  const [allSpreadsOpen, setAllSpreadsOpen] = useState(false);
  const [activeInsight, setActiveInsight] = useState<'webinars' | 'news' | 'podcasts' | null>(null);
  const [educationOpen, setEducationOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<MultiAssetProduct | null>(null);
  const [legalDocKey, setLegalDocKey] = useState<string | null>(null);

  const launchDemo = (pair = 'EURUSD') => {
    setDemoPair(pair);
    setDemoOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Navbar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenInstitutional={() => setInstitutionalOpen(true)}
        onOpenCallback={() => setCallbackOpen(true)}
      />

      <main id="top" className="flex-1">
        {/* Hero Section */}
        <section className="bg-light-surface-variant py-section-sm lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-md lg:gap-gutter-lg">
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">
                Trade forex
              </h1>

              <ul className="flex flex-col gap-gutter-sm lg:gap-gutter-md">
                <li className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-light-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-body text-body-md lg:text-body-lg text-light-on-surface text-pretty">
                    Tight spreads across spot, options, swaps, and forwards
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-light-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-body text-body-md lg:text-body-lg text-light-on-surface text-pretty tabular-nums">
                    Average execution speed of 0.014 seconds on market orders
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-light-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  >
                    check_circle
                  </span>
                  <span className="font-body text-body-md lg:text-body-lg text-light-on-surface text-pretty">
                    Advanced tools on a professional-grade platform available for free
                  </span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs">
                <a
                  href={OPEN_ACCOUNT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-lg rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
                >
                  Open account
                </a>
                <a
                  href="#platform"
                  className="inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-lg rounded-sm border border-light-outline bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap"
                >
                  See our platform
                </a>
              </div>

              {/* Mobile Hero Image */}
              <div className="lg:hidden rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface">
                <BrandImage
                  src={STITCH_IMAGES.heroApp}
                  alt="Tirth FX mobile trading app displaying EUR/USD chart"
                  className="w-full h-56 object-cover"
                  fallbackLabel="Tirth FX Mobile Trading App"
                />
              </div>

              {/* Trust & Rating Badges */}
              <div className="grid grid-cols-3 lg:flex lg:flex-wrap items-center gap-gutter-sm lg:gap-gutter-xl pt-gutter-sm lg:pt-gutter-md border-t border-light-outline-variant">
                <div className="flex items-center gap-gutter-sm">
                  <span className="hidden lg:inline-flex shrink-0" aria-hidden="true">
                    <span className="material-symbols-outlined text-light-tertiary text-headline-md">
                      workspace_premium
                    </span>
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm lg:text-label-lg text-light-on-surface">
                      Best Forex Broker
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant">
                      BrokerChooser, 2025
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-sm">
                  <span className="hidden lg:inline-flex shrink-0" aria-hidden="true">
                    <span className="material-symbols-outlined text-light-primary text-headline-md">
                      shop
                    </span>
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm lg:text-label-lg text-light-on-surface">
                      Google Play
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      4.4 / 5
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-gutter-sm">
                  <span className="hidden lg:inline-flex shrink-0" aria-hidden="true">
                    <span className="material-symbols-outlined text-light-primary text-headline-md">
                      phone_iphone
                    </span>
                  </span>
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm lg:text-label-lg text-light-on-surface">
                      App Store
                    </span>
                    <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      4.6 / 5
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Hero Image */}
            <div className="hidden lg:block lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface">
                <BrandImage
                  src={STITCH_IMAGES.heroApp}
                  alt="Tirth FX mobile trading app displaying EUR/USD live chart and order ticket"
                  className="w-full h-96 object-cover"
                  fallbackLabel="Tirth FX Trading Platform"
                />
              </div>
            </div>
          </div>
        </section>

        {/* What You Should Know About Forex */}
        <section className="bg-light-surface-container-low py-section-sm lg:py-section-lg border-y border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-md lg:gap-gutter-xl items-start">
            <div className="lg:col-span-5">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                This is what you should know about forex
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col gap-gutter-md max-w-prose">
              <p className="font-body text-body-md lg:text-body-lg text-light-on-surface text-pretty">
                Forex, or FX, involves trading one currency for another at an agreed exchange rate. It is the world’s largest financial market, operating 24 hours a day, 5 days a week. Forex trading is highly speculative, and you should understand the risks involved.
              </p>
              <p className="hidden lg:block font-body text-body-md text-light-on-surface-variant text-pretty">
                Forex (FX) products are complex instruments and come with a high risk of losing money rapidly due to leverage. You should consider whether you understand how FX trading works and whether you can afford to take the high risk of losing your money.
              </p>
              <div>
                <button
                  type="button"
                  onClick={() => setLegalDocKey('risk-info')}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline cursor-pointer"
                >
                  <span>Read more about forex trading risks</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Forex Spreads and Margin */}
        <SpreadsSection
          onOpenAllSpreads={() => setAllSpreadsOpen(true)}
          onTradePair={(pair) => launchDemo(pair)}
        />

        {/* Trading Platform Features */}
        <section id="platform" className="bg-light-surface-container py-section-sm lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col gap-gutter-lg">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Trading platform features
              </h2>

              {/* Mobile Preview Image */}
              <div className="lg:hidden rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface">
                <BrandImage
                  src={STITCH_IMAGES.platformDesktop}
                  alt="Tirth FX trading terminal preview"
                  className="w-full h-48 object-cover"
                  fallbackLabel="Tirth FX WebTrader Terminal"
                />
              </div>

              <div className="flex flex-col gap-gutter-md">
                {PLATFORM_FEATURES.map((feat, idx) => (
                  <div
                    key={feat.title}
                    className={`flex items-start gap-gutter-sm lg:gap-gutter-md ${
                      idx >= 3 ? 'hidden lg:flex' : 'flex'
                    }`}
                  >
                    <span
                      className="material-symbols-outlined text-light-primary mt-0.5 shrink-0"
                      aria-hidden="true"
                    >
                      {feat.icon}
                    </span>
                    <div>
                      <h3 className="font-title text-title-md text-light-on-surface">
                        <span className="lg:hidden">{feat.mobileTitle ?? feat.title}</span>
                        <span className="hidden lg:inline">{feat.title}</span>
                      </h3>
                      <p className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant text-pretty">
                        <span className="lg:hidden">{feat.mobileDescription ?? feat.description}</span>
                        <span className="hidden lg:inline">{feat.description}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs">
                <button
                  type="button"
                  onClick={() => launchDemo('EURUSD')}
                  className="inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-lg rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    candlestick_chart
                  </span>
                  <span>Try the platform</span>
                </button>
                <a
                  href="#faqs"
                  className="hidden lg:inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-lg rounded-sm border border-light-outline bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap"
                >
                  See more features
                </a>
              </div>
            </div>

            {/* Desktop Preview Image */}
            <div className="hidden lg:block lg:col-span-6">
              <div className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface">
                <BrandImage
                  src={STITCH_IMAGES.platformDesktop}
                  alt="Tirth FX desktop trading workstation showing multi-chart analysis and order ticket"
                  className="w-full h-96 object-cover"
                  fallbackLabel="Tirth FX Desktop Workstation"
                />
              </div>
            </div>
          </div>
        </section>

        {/* More Reasons to Trade FX with Tirth FX */}
        <section className="bg-light-surface py-section-sm lg:py-section-lg">
          <div className="max-w-4xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              More reasons to trade FX with Tirth FX
            </h2>
            <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
              {REASONS_TO_TRADE.map((item) => (
                <details key={item.title} className="group py-4" open={item.defaultOpen}>
                  <summary className="flex items-center justify-between cursor-pointer list-none font-title text-title-md lg:text-title-lg text-light-on-surface hover:text-light-primary transition-colors duration-state-change">
                    <span>{item.title}</span>
                    <span
                      className="material-symbols-outlined text-light-on-surface-variant group-open:rotate-180 transition-transform duration-state-change"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <div className="pt-3 pr-gutter-xl">
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {item.content}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Sharpen Your Strategy with Curated Insights */}
        <section
          id="insights"
          className="bg-light-surface-container-low py-section-sm lg:py-section-lg border-y border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg lg:gap-gutter-xl">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Sharpen your strategy with curated insights
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              <article className="h-full flex flex-col justify-between bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg">
                <div>
                  <span
                    className="material-symbols-outlined text-light-primary text-headline-md mb-gutter-sm"
                    aria-hidden="true"
                  >
                    video_camera_front
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface mb-gutter-xs">
                    Webinars
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty mb-gutter-md">
                    Regular sessions designed to help you become a more disciplined currency trader.
                  </p>
                </div>
                <footer>
                  <button
                    type="button"
                    onClick={() => setActiveInsight('webinars')}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline cursor-pointer"
                  >
                    <span>Sign up for webinars</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>

              <article className="h-full flex flex-col justify-between bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg">
                <div>
                  <span
                    className="material-symbols-outlined text-light-primary text-headline-md mb-gutter-sm"
                    aria-hidden="true"
                  >
                    newspaper
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface mb-gutter-xs">
                    Real-time news
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty mb-gutter-md">
                    Daily commentary and in-depth analysis across global markets available directly inside Tirth FX.
                  </p>
                </div>
                <footer>
                  <button
                    type="button"
                    onClick={() => setActiveInsight('news')}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline cursor-pointer"
                  >
                    <span>Check the news</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>

              <article className="h-full flex flex-col justify-between bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg">
                <div>
                  <span
                    className="material-symbols-outlined text-light-primary text-headline-md mb-gutter-sm"
                    aria-hidden="true"
                  >
                    podcasts
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface mb-gutter-xs">
                    Podcasts
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty mb-gutter-md">
                    A quick way to get up to speed on central bank policy, macro news, and upcoming risks.
                  </p>
                </div>
                <footer>
                  <button
                    type="button"
                    onClick={() => setActiveInsight('podcasts')}
                    className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline cursor-pointer"
                  >
                    <span>Listen to the latest episodes</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </footer>
              </article>
            </div>

            {/* Education Callout Banner */}
            <div className="bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg lg:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  Education
                </span>
                <h3 className="font-headline text-title-lg lg:text-headline-md text-light-on-surface text-balance">
                  Want to learn about FX, ways to trade it, pips, leveraging, and more?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEducationOpen(true)}
                className="inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-lg rounded-sm border border-light-outline bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container-low shrink-0 transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                Learn about FX
              </button>
            </div>
          </div>
        </section>

        {/* Forex Trading FAQs */}
        <section id="faqs" className="bg-light-surface py-section-sm lg:py-section-lg">
          <div className="max-w-4xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-md lg:gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              Forex trading FAQs
            </h2>
            <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
              {FAQ_ITEMS.map((faq) => (
                <details key={faq.question} className="group py-3.5 lg:py-4">
                  <summary className="flex items-center justify-between cursor-pointer list-none font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors duration-state-change gap-4">
                    <span>{faq.question}</span>
                    <span
                      className="material-symbols-outlined text-light-on-surface-variant group-open:rotate-180 transition-transform duration-state-change shrink-0"
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </summary>
                  <div className="pt-2.5 lg:pt-3 pr-gutter-md lg:pr-gutter-xl">
                    <p className="font-body text-body-sm lg:text-body-md text-light-on-surface-variant text-pretty">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* You Might Also Like */}
        <section className="bg-light-surface-container-low py-section-sm lg:py-section-lg border-t border-light-outline-variant">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
              You might also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md lg:gap-gutter-lg items-stretch">
              {RELATED_PRODUCTS.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="group h-full flex flex-col justify-between bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg hover:bg-light-surface-container hover:border-light-primary transition-colors duration-state-change ease-state-change text-left cursor-pointer"
                >
                  <header className="w-full flex items-center justify-between mb-gutter-sm">
                    <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary">
                      {product.title}
                    </h3>
                    <span
                      className="material-symbols-outlined text-light-primary"
                      aria-hidden="true"
                    >
                      arrow_forward
                    </span>
                  </header>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {product.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Warm Conversion Banner */}
        <section className="bg-surface-warm text-on-surface-warm py-section-sm lg:py-section-lg">
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center">
            <div className="lg:col-span-8 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface-warm text-balance">
                Get the widest range of products in a single account
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-on-surface-warm text-pretty">
                Join traders worldwide accessing cash and margin products in one powerful Tirth FX account.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md pt-gutter-xs">
                <a
                  href={OPEN_ACCOUNT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-lg rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap"
                >
                  Open account
                </a>
                <button
                  type="button"
                  onClick={() => launchDemo('EURUSD')}
                  className="inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-lg rounded-sm border border-light-outline bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                >
                  Practise in our demo
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 flex items-center gap-gutter-md bg-light-surface rounded-md border border-light-outline-variant p-gutter-lg">
              <span
                className="material-symbols-outlined text-light-primary text-headline-lg shrink-0"
                aria-hidden="true"
              >
                verified_user
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface">
                  Tirth FX Client Protection
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Segregated client accounts &amp; tier-1 liquidity execution
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* Request a Call Back Section */}
        <section
          id="callback"
          className="bg-light-surface py-section-sm lg:py-section-lg border-t border-light-outline-variant"
        >
          <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-gutter-md">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Request a call back
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-light-on-surface-variant text-pretty">
                Have questions about spreads, margin tiers, platform setup, or account onboarding? Leave your details and a Tirth FX specialist will call you at your preferred time.
              </p>
              <ul className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary mt-0.5 shrink-0" aria-hidden="true">
                    schedule
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    Callback windows across London, New York, and Tokyo sessions
                  </span>
                </li>
                <li className="flex items-start gap-gutter-sm">
                  <span className="material-symbols-outlined text-light-primary mt-0.5 shrink-0" aria-hidden="true">
                    support_agent
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    Direct access to dedicated FX trading &amp; onboarding specialists
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7 bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-lg lg:p-gutter-xl">
              <CallbackForm />
            </div>
          </div>
        </section>
      </main>

      {/* Dark Footer */}
      <footer id="contact" className="bg-footer-surface text-on-footer-surface py-section-sm lg:py-section-lg">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-lg lg:gap-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-gutter-lg lg:gap-gutter-xl">
            {/* Brand & Contact Details */}
            <div className="lg:col-span-1 flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <BrandImage
                  src={STITCH_IMAGES.logo}
                  alt="Tirth FX logo"
                  className="w-9 h-9 lg:w-10 lg:h-10 rounded-full object-cover border border-dark-outline-variant"
                  fallbackLabel="TFX"
                  fallbackIcon="currency_exchange"
                />
                <span className="font-headline text-title-lg text-on-footer-surface">Tirth FX</span>
              </div>
              <div className="flex flex-col gap-gutter-xs font-body text-body-sm text-dark-on-surface-variant">
                <p className="font-title text-title-md text-on-footer-surface">
                  Tirth FX Markets Desk
                </p>
                <p className="text-balance">Global Client Support</p>
                <a
                  href="mailto:sharmatm2023@gmail.com"
                  className="inline-flex items-center gap-gutter-xs text-dark-primary hover:underline pt-gutter-xs"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    mail
                  </span>
                  <span>sharmatm2023@gmail.com</span>
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-footer-surface">
                Products &amp; pricing
              </h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-dark-on-surface-variant">
                <li>
                  <a href="#spreads" className="hover:text-on-footer-surface">
                    Forex
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(RELATED_PRODUCTS[1])}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    CFDs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(RELATED_PRODUCTS[0])}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    Options
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(RELATED_PRODUCTS[2])}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    Stocks &amp; ETFs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(RELATED_PRODUCTS[3])}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    Commodities
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setAllSpreadsOpen(true)}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    General charges
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-footer-surface">Platforms</h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-dark-on-surface-variant">
                <li>
                  <a href="#platform" className="hover:text-on-footer-surface">
                    Compare platforms
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => launchDemo('EURUSD')}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    Tirth FX WebTrader
                  </button>
                </li>
                <li>
                  <a href="#platform" className="hover:text-on-footer-surface">
                    Tirth FX Mobile App
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInstitutionalOpen(true)}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    Connectivity &amp; APIs
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => launchDemo('EURUSD')}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    TradingView access
                  </button>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-footer-surface">
                Accounts &amp; service
              </h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-dark-on-surface-variant">
                <li>
                  <a href="mailto:sharmatm2023@gmail.com" className="hover:text-on-footer-surface">
                    Client service
                  </a>
                </li>
                <li>
                  <a
                    href={OPEN_ACCOUNT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-on-footer-surface"
                  >
                    Standard account
                  </a>
                </li>
                <li>
                  <a
                    href={OPEN_ACCOUNT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-on-footer-surface"
                  >
                    Professional account
                  </a>
                </li>
                <li>
                  <a
                    href={OPEN_ACCOUNT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-on-footer-surface"
                  >
                    Corporate account
                  </a>
                </li>
                <li>
                  <a href="#faqs" className="hover:text-on-footer-surface">
                    Support centre
                  </a>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-on-footer-surface">General</h3>
              <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-dark-on-surface-variant">
                <li>
                  <a
                    href={OPEN_ACCOUNT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-on-footer-surface"
                  >
                    Open account
                  </a>
                </li>
                <li>
                  <a href="#top" className="hover:text-on-footer-surface">
                    About Tirth FX
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setInstitutionalOpen(true)}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    Institutional &amp; Partners
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setCallbackOpen(true)}
                    className="hover:text-on-footer-surface text-left cursor-pointer"
                  >
                    Request a call back
                  </button>
                </li>
                <li>
                  <a href="mailto:sharmatm2023@gmail.com" className="hover:text-on-footer-surface">
                    Contact Tirth FX
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-dark-outline-variant pt-gutter-md lg:pt-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-md lg:gap-gutter-lg font-body text-body-sm text-dark-on-surface-variant">
              <button
                type="button"
                onClick={() => setLegalDocKey('margin-info')}
                className="hover:text-on-footer-surface cursor-pointer"
              >
                Margin information
              </button>
              <button
                type="button"
                onClick={() => setLegalDocKey('risk-info')}
                className="hover:text-on-footer-surface cursor-pointer"
              >
                Risk information
              </button>
              <button
                type="button"
                onClick={() => setLegalDocKey('terms')}
                className="hover:text-on-footer-surface cursor-pointer"
              >
                Terms of Use
              </button>
              <button
                type="button"
                onClick={() => setLegalDocKey('protection')}
                className="hover:text-on-footer-surface cursor-pointer"
              >
                Protection of funds
              </button>
              <button
                type="button"
                onClick={() => setLegalDocKey('privacy')}
                className="hover:text-on-footer-surface cursor-pointer"
              >
                Privacy policy
              </button>
              <a href="mailto:sharmatm2023@gmail.com" className="hover:text-on-footer-surface">
                Complaints
              </a>
            </div>
            <div className="flex flex-col gap-gutter-sm font-body text-body-sm text-dark-on-surface-variant text-pretty">
              <p className="font-title text-title-md text-on-footer-surface">Disclaimer</p>
              <p>
                This website is operated by Tirth FX. For client inquiries, account onboarding, or institutional partnerships, contact{' '}
                <a href="mailto:sharmatm2023@gmail.com" className="text-dark-primary underline">
                  sharmatm2023@gmail.com
                </a>
                .
              </p>
              <p>
                All trading and investing in forex and CFDs comes with high risk, including the potential to lose your entire invested capital. Ensure you fully understand the risks involved before trading on margin.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectPair={(pair) => launchDemo(pair)}
      />
      <InstitutionalModal
        isOpen={institutionalOpen}
        onClose={() => setInstitutionalOpen(false)}
      />
      <CallbackModal
        isOpen={callbackOpen}
        onClose={() => setCallbackOpen(false)}
      />
      {demoOpen && (
        <DemoPlatformModal
          key={demoPair}
          isOpen={demoOpen}
          initialPair={demoPair}
          onClose={() => setDemoOpen(false)}
        />
      )}
      <AllSpreadsModal
        isOpen={allSpreadsOpen}
        onClose={() => setAllSpreadsOpen(false)}
        onTradePair={(pair) => launchDemo(pair)}
      />
      <InsightsModal
        activeInsight={activeInsight}
        onClose={() => setActiveInsight(null)}
      />
      <EducationModal
        isOpen={educationOpen}
        onClose={() => setEducationOpen(false)}
      />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
      <LegalModal
        docKey={legalDocKey}
        onClose={() => setLegalDocKey(null)}
      />
    </div>
  );
}
