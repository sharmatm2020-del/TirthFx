import { useEffect, useState } from 'react';
import { OPEN_ACCOUNT_URL, STITCH_IMAGES } from '../data/forexData';
import { BrandImage } from './BrandImage';

interface NavbarProps {
  onOpenSearch: () => void;
  onOpenInstitutional: () => void;
  onOpenCallback: () => void;
}

const NAV_LINKS = [
  { label: 'Products', href: '#spreads', id: 'products' },
  { label: 'Platforms & accounts', href: '#platform', id: 'platform' },
  { label: 'Pricing', href: '#spreads', id: 'pricing' },
  { label: 'Learn', href: '#insights', id: 'learn' },
  { label: 'About us', href: '#contact', id: 'about' },
];

export function Navbar({
  onOpenSearch,
  onOpenInstitutional,
  onOpenCallback,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('products');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Risk Warning Top Strip */}
      <div className="bg-footer-surface text-on-footer-surface py-2 px-gutter-md lg:px-page-margin text-center">
        <p className="hidden md:block font-body text-body-sm max-w-6xl mx-auto text-pretty">
          CFDs and Forex are complex instruments and come with a high risk of losing money rapidly due to leverage. You should consider whether you understand how FX and CFDs work and whether you can afford to take the high risk of losing your money.
        </p>
        <p className="md:hidden font-body text-body-sm text-pretty">
          CFDs &amp; Forex carry a high risk of losing money rapidly due to leverage. Ensure you understand the risks.
        </p>
      </div>

      {/* Sticky Site Header */}
      <header className="sticky top-0 z-40 bg-light-surface border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin h-14 lg:h-16 flex items-center justify-between gap-gutter-sm lg:gap-gutter-md">
          <div className="flex items-center gap-gutter-xl">
            <a href="#top" className="flex items-center gap-gutter-sm shrink-0 whitespace-nowrap">
              <BrandImage
                src={STITCH_IMAGES.logo}
                alt="Tirth FX logo"
                className="w-9 h-9 lg:w-10 lg:h-10 rounded-full object-cover border border-light-outline-variant"
                fallbackLabel="TFX"
                fallbackIcon="currency_exchange"
              />
              <span className="font-headline text-title-lg text-light-on-surface whitespace-nowrap">
                Tirth FX
              </span>
            </a>

            <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-gutter-lg">
              {NAV_LINKS.map((link) => {
                const isActive = activeNav === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => setActiveNav(link.id)}
                    className={`font-label text-label-lg py-5 border-b-2 transition-colors duration-state-change whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'text-light-primary border-light-primary'
                        : 'text-light-on-surface-variant border-transparent hover:text-light-on-surface'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={onOpenInstitutional}
              className="hidden md:inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface mr-gutter-xs transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                corporate_fare
              </span>
              <span>For institutions</span>
            </button>

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search Tirth FX"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                search
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCallback}
              className="hidden sm:inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-md lg:px-gutter-lg rounded-sm border border-light-outline bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request a call back
            </button>

            <a
              href={OPEN_ACCOUNT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-gutter-sm h-10 px-gutter-md lg:px-gutter-lg rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
            >
              Open account
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-footer-surface/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 w-full max-w-xs bg-light-surface border-l border-light-outline-variant p-gutter-lg flex flex-col justify-between">
            <div className="flex flex-col gap-gutter-lg">
              <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <BrandImage
                    src={STITCH_IMAGES.logo}
                    alt="Tirth FX logo"
                    className="w-9 h-9 rounded-full object-cover border border-light-outline-variant"
                    fallbackLabel="TFX"
                  />
                  <span className="font-headline text-title-lg text-light-on-surface">Tirth FX</span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    close
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="flex items-center gap-gutter-sm w-full h-11 px-gutter-md rounded-sm border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant font-body text-body-md text-left cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  search
                </span>
                <span>Search pairs, tools, FAQs...</span>
              </button>

              <nav className="flex flex-col divide-y divide-light-outline-variant">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      setActiveNav(link.id);
                      setMobileMenuOpen(false);
                    }}
                    className="py-3.5 font-label text-label-lg text-light-on-surface hover:text-light-primary flex items-center justify-between"
                  >
                    <span>{link.label}</span>
                    <span className="material-symbols-outlined text-title-md text-light-on-surface-variant" aria-hidden="true">
                      chevron_right
                    </span>
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenInstitutional();
                  }}
                  className="py-3.5 font-label text-label-lg text-light-on-surface hover:text-light-primary flex items-center justify-between text-left cursor-pointer"
                >
                  <span>For institutions</span>
                  <span className="material-symbols-outlined text-title-md text-light-on-surface-variant" aria-hidden="true">
                    corporate_fare
                  </span>
                </button>
              </nav>
            </div>

            <div className="flex flex-col gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
              <a
                href={OPEN_ACCOUNT_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full h-11 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg inline-flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change"
              >
                Open account
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCallback();
                }}
                className="w-full h-11 rounded-sm border border-light-outline bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
              >
                Request a call back
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
