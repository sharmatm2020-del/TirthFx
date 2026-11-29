import { useState, type FormEvent } from 'react';
import {
  EXTENDED_FX_PAIRS,
  INSIGHTS_CONTENT,
  LEGAL_DOCUMENTS,
  OPEN_ACCOUNT_URL,
  type MultiAssetProduct,
} from '../data/forexData';

interface AllSpreadsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTradePair: (pair: string) => void;
}

export function AllSpreadsModal({ isOpen, onClose, onTradePair }: AllSpreadsModalProps) {
  const [filterCat, setFilterCat] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [clientTier, setClientTier] = useState<'Retail' | 'Professional'>('Retail');

  if (!isOpen) return null;

  const categories = ['All', 'Major', 'Minor', 'Exotic', 'Crypto FX', 'FX Options', 'Commodities'];
  const filtered = EXTENDED_FX_PAIRS.filter((row) => {
    const matchesCat = filterCat === 'All' || row.category === filterCat;
    const matchesSearch = row.pair.toLowerCase().includes(search.trim().toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-footer-surface/70 p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="FX Spreads & Margin Schedule"
    >
      <div className="w-full max-w-4xl bg-light-surface rounded-lg border border-light-outline-variant shadow-xl overflow-hidden my-auto">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              FX Spreads &amp; Margin Schedule (185+ Pairs)
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Showing key liquid instruments across Major, Minor, Exotic, Crypto FX, and Options.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close spreads directory"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilterCat(cat)}
                  className={`px-3 py-1.5 rounded-sm font-label text-label-sm cursor-pointer ${
                    filterCat === cat
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-gutter-sm">
              <div className="flex items-center rounded-sm border border-light-outline-variant p-0.5 bg-light-surface-container-low">
                {(['Retail', 'Professional'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setClientTier(tier)}
                    className={`px-3 py-1 rounded-sm font-label text-label-sm cursor-pointer ${
                      clientTier === tier
                        ? 'bg-light-surface text-light-primary shadow-xs'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter pair..."
                className="h-9 px-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-sm w-36"
              />
            </div>
          </div>

          <div className="max-h-[50vh] overflow-y-auto rounded-md border border-light-outline-variant">
            <table className="w-full text-left border-collapse">
              <thead className="bg-light-surface-container-low border-b border-light-outline-variant sticky top-0">
                <tr>
                  <th className="py-2.5 px-4 font-label text-label-sm text-light-on-surface-variant uppercase">
                    Instrument
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-sm text-light-on-surface-variant uppercase">
                    Bid / Ask
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-sm text-light-on-surface-variant uppercase">
                    Min. spread
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-sm text-light-on-surface-variant uppercase">
                    {clientTier} Margin
                  </th>
                  <th className="py-2.5 px-4 font-label text-label-sm text-light-on-surface-variant uppercase text-right">
                    Demo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {filtered.map((row) => (
                  <tr key={row.pair} className="hover:bg-light-surface-container-low">
                    <td className="py-3 px-4">
                      <div className="font-title text-title-md text-light-on-surface">{row.pair}</div>
                      <div className="font-body text-body-sm text-light-on-surface-variant">
                        {row.category}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-body-sm tabular-nums text-light-on-surface-variant">
                      {row.bid.toFixed(row.decimals)} / {row.ask.toFixed(row.decimals)}
                    </td>
                    <td className="py-3 px-4 font-mono text-mono-md tabular-nums text-light-on-surface">
                      {row.spread}
                    </td>
                    <td className="py-3 px-4 font-mono text-mono-md tabular-nums text-light-on-surface">
                      {clientTier === 'Professional' ? row.proMargin ?? row.margin : row.margin}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onTradePair(row.pair.replace(' Vanilla', ''));
                        }}
                        className="px-3 py-1.5 rounded-sm border border-light-outline text-light-primary font-label text-label-sm hover:bg-light-surface-container cursor-pointer"
                      >
                        Trade
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InsightsModalProps {
  activeInsight: 'webinars' | 'news' | 'podcasts' | null;
  onClose: () => void;
}

export function InsightsModal({ activeInsight, onClose }: InsightsModalProps) {
  const [email, setEmail] = useState('');
  const [registeredTitle, setRegisteredTitle] = useState<string | null>(null);
  const [playingTitle, setPlayingTitle] = useState<string | null>(null);

  if (!activeInsight) return null;
  const content = INSIGHTS_CONTENT[activeInsight];

  const handleRegister = (e: FormEvent, title: string) => {
    e.preventDefault();
    if (!email.includes('@')) return;
    setRegisteredTitle(title);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-footer-surface/70 p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label={content.title}
    >
      <div className="w-full max-w-2xl bg-light-surface rounded-lg border border-light-outline-variant shadow-xl overflow-hidden my-auto">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">{content.title}</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">{content.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close insights modal"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md max-h-[70vh] overflow-y-auto">
          {content.items.map((item) => (
            <div
              key={item.title}
              className="p-gutter-md rounded-md border border-light-outline-variant bg-light-surface flex flex-col gap-2"
            >
              <div className="font-body text-body-sm text-light-primary font-medium">{item.meta}</div>
              <h3 className="font-title text-title-md text-light-on-surface">{item.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">{item.summary}</p>

              {activeInsight === 'webinars' && (
                <div className="pt-2">
                  {registeredTitle === item.title ? (
                    <span className="inline-flex items-center gap-1.5 font-label text-label-sm text-success">
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        check_circle
                      </span>
                      Seat reserved for {email}
                    </span>
                  ) : (
                    <form
                      onSubmit={(e) => handleRegister(e, item.title)}
                      className="flex flex-wrap items-center gap-2"
                    >
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email to reserve seat"
                        className="h-9 px-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-sm flex-1 min-w-48"
                      />
                      <button
                        type="submit"
                        className="h-9 px-4 rounded-sm bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container cursor-pointer"
                      >
                        Register
                      </button>
                    </form>
                  )}
                </div>
              )}

              {activeInsight === 'podcasts' && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      setPlayingTitle((prev) => (prev === item.title ? null : item.title))
                    }
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-sm border border-light-outline text-light-primary font-label text-label-sm hover:bg-light-surface-container-low cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {playingTitle === item.title ? 'pause_circle' : 'play_circle'}
                    </span>
                    <span>{playingTitle === item.title ? 'Pause briefing' : 'Play episode'}</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface EducationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EducationModal({ isOpen, onClose }: EducationModalProps) {
  const [lots, setLots] = useState(1);
  const [marginPct, setMarginPct] = useState(3.33);
  const [pairRate, setPairRate] = useState(1.0842);

  if (!isOpen) return null;

  const notional = lots * 100000;
  const requiredMarginUsd = notional * pairRate * (marginPct / 100);
  const pipValueUsd = lots * 10;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-footer-surface/70 p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Learn about FX"
    >
      <div className="w-full max-w-2xl bg-light-surface rounded-lg border border-light-outline-variant shadow-xl overflow-hidden my-auto">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            FX Essentials &amp; Margin Calculator
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close education modal"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-lg max-h-[75vh] overflow-y-auto">
          <div className="rounded-md border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-md">
            <h3 className="font-title text-title-md text-light-on-surface">
              Interactive Pip Value &amp; Margin Calculator
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-sm">
              <div>
                <label className="block font-label text-label-sm text-light-on-surface mb-1">
                  Position Size (Lots)
                </label>
                <input
                  type="number"
                  min={0.01}
                  step={0.1}
                  value={lots}
                  onChange={(e) => setLots(Math.max(0.01, Number(e.target.value) || 0.1))}
                  className="w-full h-9 px-3 rounded-sm border border-light-outline bg-light-surface font-mono text-body-md tabular-nums"
                />
              </div>
              <div>
                <label className="block font-label text-label-sm text-light-on-surface mb-1">
                  Margin Requirement (%)
                </label>
                <select
                  value={marginPct}
                  onChange={(e) => setMarginPct(Number(e.target.value))}
                  className="w-full h-9 px-3 rounded-sm border border-light-outline bg-light-surface font-mono text-body-md tabular-nums"
                >
                  <option value={3.33}>3.33% (30:1)</option>
                  <option value={4}>4.00% (25:1)</option>
                  <option value={5}>5.00% (20:1)</option>
                  <option value={50}>50.0% (2:1 Crypto FX)</option>
                </select>
              </div>
              <div>
                <label className="block font-label text-label-sm text-light-on-surface mb-1">
                  EUR/USD Reference Rate
                </label>
                <input
                  type="number"
                  step={0.001}
                  value={pairRate}
                  onChange={(e) => setPairRate(Math.max(0.1, Number(e.target.value) || 1.0842))}
                  className="w-full h-9 px-3 rounded-sm border border-light-outline bg-light-surface font-mono text-body-md tabular-nums"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-gutter-sm pt-2 border-t border-light-outline-variant font-mono tabular-nums">
              <div>
                <div className="font-body text-body-sm text-light-on-surface-variant">Notional</div>
                <div className="font-semibold text-light-on-surface">
                  €{notional.toLocaleString('en-US')}
                </div>
              </div>
              <div>
                <div className="font-body text-body-sm text-light-on-surface-variant">Pip Value</div>
                <div className="font-semibold text-light-on-surface">${pipValueUsd.toFixed(2)} / pip</div>
              </div>
              <div>
                <div className="font-body text-body-sm text-light-on-surface-variant">
                  Required Margin
                </div>
                <div className="font-semibold text-light-primary">
                  ${requiredMarginUsd.toLocaleString('en-US', { maximumFractionDigits: 2 })}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-md">
            <div>
              <h4 className="font-title text-title-md text-light-on-surface mb-1">
                What is a pip in forex?
              </h4>
              <p className="font-body text-body-md text-light-on-surface-variant">
                A pip (percentage in point) is typically the fourth decimal place (0.0001) on major pairs like EUR/USD, or the second decimal place (0.01) on JPY pairs. Tirth FX also displays fractional pipettes (5th decimal) for tighter pricing.
              </p>
            </div>
            <div>
              <h4 className="font-title text-title-md text-light-on-surface mb-1">
                How leverage and initial margin work
              </h4>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Margin allows you to control a larger currency notional with a fraction of the capital upfront. While leverage magnifies potential gains, it equally magnifies losses if the market moves against your position.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProductModalProps {
  product: MultiAssetProduct | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-footer-surface/70 p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
    >
      <div className="w-full max-w-lg bg-light-surface rounded-lg border border-light-outline-variant shadow-xl overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Tirth FX · {product.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product modal"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <p className="font-body text-body-md text-light-on-surface">{product.description}</p>

          <div className="grid grid-cols-2 gap-gutter-md p-3 rounded-sm bg-light-surface-container-low border border-light-outline-variant">
            <div>
              <div className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Market Coverage
              </div>
              <div className="font-mono text-title-md text-light-on-surface tabular-nums">
                {product.marketsCount}
              </div>
            </div>
            <div>
              <div className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Indicative Pricing
              </div>
              <div className="font-mono text-title-md text-light-primary tabular-nums">
                {product.typicalSpreadOrFee}
              </div>
            </div>
          </div>

          <ul className="flex flex-col gap-2">
            {product.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 font-body text-body-md text-light-on-surface-variant">
                <span className="material-symbols-outlined text-light-primary text-title-md mt-0.5" aria-hidden="true">
                  check_circle
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href={OPEN_ACCOUNT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-10 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container inline-flex items-center justify-center"
          >
            Open multi-asset account
          </a>
        </div>
      </div>
    </div>
  );
}

interface LegalModalProps {
  docKey: string | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  if (!docKey || !LEGAL_DOCUMENTS[docKey]) return null;
  const doc = LEGAL_DOCUMENTS[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-footer-surface/70 p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
    >
      <div className="w-full max-w-lg bg-light-surface rounded-lg border border-light-outline-variant shadow-xl overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
          <h2 className="font-headline text-title-lg text-light-on-surface">{doc.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close document"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          {doc.sections.map((sec) => (
            <div key={sec.heading}>
              <h3 className="font-title text-title-md text-light-on-surface mb-1">{sec.heading}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {sec.body}
              </p>
            </div>
          ))}
          <button
            type="button"
            onClick={onClose}
            className="self-end px-gutter-lg h-10 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
