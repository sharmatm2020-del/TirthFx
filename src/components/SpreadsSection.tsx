import { useState, type KeyboardEvent } from 'react';
import { SPREAD_CATEGORIES, type SpreadTabId } from '../data/forexData';

interface SpreadsSectionProps {
  onOpenAllSpreads: () => void;
  onTradePair: (pair: string) => void;
}

export function SpreadsSection({ onOpenAllSpreads, onTradePair }: SpreadsSectionProps) {
  const [activeTab, setActiveTab] = useState<SpreadTabId>('fx-spot');

  const currentCategory =
    SPREAD_CATEGORIES.find((cat) => cat.id === activeTab) ?? SPREAD_CATEGORIES[0];

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (e.key === 'ArrowRight') {
      const next = SPREAD_CATEGORIES[(currentIndex + 1) % SPREAD_CATEGORIES.length];
      setActiveTab(next.id);
    } else if (e.key === 'ArrowLeft') {
      const prev =
        SPREAD_CATEGORIES[(currentIndex - 1 + SPREAD_CATEGORIES.length) % SPREAD_CATEGORIES.length];
      setActiveTab(prev.id);
    }
  };

  return (
    <section id="spreads" className="bg-light-surface py-section-sm lg:py-section-lg">
      <div className="max-w-5xl mx-auto px-gutter-md lg:px-page-margin flex flex-col gap-gutter-md lg:gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
            Forex &amp; commodities spreads and margin
          </h2>
        </div>

        <div>
          <div
            role="tablist"
            aria-label="Trading product categories"
            className="flex items-center gap-gutter-md lg:gap-gutter-lg border-b border-light-outline-variant mb-gutter-md lg:mb-gutter-lg overflow-x-auto"
          >
            {SPREAD_CATEGORIES.map((category, idx) => {
              const isSelected = category.id === activeTab;
              return (
                <button
                  key={category.id}
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={isSelected}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTab(category.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`pb-2.5 lg:pb-3 border-b-2 font-label text-label-lg transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'border-light-primary text-light-primary'
                      : 'border-transparent text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`panel-${currentCategory.id}`}
            aria-labelledby={`tab-${currentCategory.id}`}
            tabIndex={0}
          >
            <div className="w-full overflow-x-auto rounded-md border border-light-outline-variant bg-light-surface">
              <table className="w-full text-left border-collapse">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <tr>
                    <th
                      scope="col"
                      className="py-2.5 lg:py-3 px-gutter-md lg:px-gutter-lg font-label text-label-sm text-light-on-surface-variant uppercase"
                    >
                      {currentCategory.firstColumnLabel}
                    </th>
                    <th
                      scope="col"
                      className="py-2.5 lg:py-3 px-gutter-md lg:px-gutter-lg font-label text-label-sm text-light-on-surface-variant uppercase"
                    >
                      Min. spread
                    </th>
                    <th
                      scope="col"
                      className="py-2.5 lg:py-3 px-gutter-md lg:px-gutter-lg font-label text-label-sm text-light-on-surface-variant uppercase text-right"
                    >
                      Margin*
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {currentCategory.rows.map((row) => (
                    <tr
                      key={row.pair}
                      onClick={() => onTradePair(row.pair.replace(' Vanilla', ''))}
                      title={`Preview ${row.pair} in Tirth FX WebTrader`}
                      className="hover:bg-light-surface-container-low transition-colors duration-state-change cursor-pointer"
                    >
                      <td className="py-3 lg:py-4 px-gutter-md lg:px-gutter-lg font-title text-title-md text-light-on-surface">
                        {row.pair}
                      </td>
                      <td className="py-3 lg:py-4 px-gutter-md lg:px-gutter-lg font-mono text-mono-md text-light-on-surface tabular-nums">
                        {row.spread}
                      </td>
                      <td className="py-3 lg:py-4 px-gutter-md lg:px-gutter-lg font-mono text-mono-md text-light-on-surface tabular-nums text-right">
                        {row.margin}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pt-gutter-xs">
          <div className="flex flex-col gap-gutter-xs">
            <button
              type="button"
              onClick={onOpenAllSpreads}
              className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline self-start cursor-pointer"
            >
              <span>See spreads for 185+ FX pairs</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </button>
            <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
              Please note, these fees are indicative and may vary according to your country of residence. *Initial margin for retail clients. Professional clients can get lower margin requirements.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0">
            <span className="px-3 py-1.5 rounded-sm bg-light-surface-container text-light-primary font-label text-label-sm uppercase whitespace-nowrap">
              NO EXCHANGE FEES
            </span>
            <span className="px-3 py-1.5 rounded-sm bg-light-surface-container text-light-primary font-label text-label-sm uppercase whitespace-nowrap">
              NO THIRD-PARTY FEES
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
