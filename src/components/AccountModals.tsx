import { useEffect, useState, type FormEvent } from 'react';
import { EXTENDED_FX_PAIRS, FAQ_ITEMS, PLATFORM_FEATURES } from '../data/forexData';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPair: (pair: string) => void;
}

export function SearchModal({ isOpen, onClose, onSelectPair }: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedPairs = EXTENDED_FX_PAIRS.filter(
    (p) => p.pair.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
  ).slice(0, 6);
  const matchedFeatures = PLATFORM_FEATURES.filter(
    (f) => f.title.toLowerCase().includes(q) || f.description.toLowerCase().includes(q)
  ).slice(0, 3);
  const matchedFaqs = FAQ_ITEMS.filter(
    (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q)
  ).slice(0, 3);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-footer-surface/70 p-gutter-md pt-16 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Search Tirth FX"
    >
      <div className="w-full max-w-2xl bg-light-surface rounded-lg border border-light-outline-variant shadow-xl overflow-hidden">
        <div className="p-gutter-md border-b border-light-outline-variant flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
            search
          </span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search FX pairs (e.g. EURUSD, USDJPY), platform tools, or FAQs..."
            className="flex-1 bg-transparent font-body text-body-md text-light-on-surface focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-md max-h-[65vh] overflow-y-auto flex flex-col gap-gutter-md">
          <div>
            <h3 className="font-label text-label-sm text-light-on-surface-variant uppercase mb-2">
              FX Instruments
            </h3>
            {matchedPairs.length === 0 ? (
              <p className="font-body text-body-sm text-light-on-surface-variant">
                No matching currency pairs.
              </p>
            ) : (
              <div className="divide-y divide-light-outline-variant border border-light-outline-variant rounded-sm">
                {matchedPairs.map((pair) => (
                  <button
                    key={pair.pair}
                    type="button"
                    onClick={() => {
                      onSelectPair(pair.pair.replace(' Vanilla', ''));
                      onClose();
                    }}
                    className="w-full px-3 py-2.5 flex items-center justify-between hover:bg-light-surface-container-low text-left cursor-pointer"
                  >
                    <div>
                      <span className="font-title text-title-md text-light-on-surface">
                        {pair.pair}
                      </span>
                      <span className="ml-2 font-body text-body-sm text-light-on-surface-variant">
                        {pair.category}
                      </span>
                    </div>
                    <div className="font-mono text-body-sm text-light-primary tabular-nums">
                      {pair.spread} · {pair.margin}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {matchedFeatures.length > 0 && (
            <div>
              <h3 className="font-label text-label-sm text-light-on-surface-variant uppercase mb-2">
                Platform Capabilities
              </h3>
              <div className="flex flex-col gap-1.5">
                {matchedFeatures.map((feat) => (
                  <a
                    key={feat.title}
                    href="#platform"
                    onClick={onClose}
                    className="p-2.5 rounded-sm border border-light-outline-variant hover:bg-light-surface-container-low"
                  >
                    <div className="font-title text-title-md text-light-on-surface">{feat.title}</div>
                    <div className="font-body text-body-sm text-light-on-surface-variant">
                      {feat.description}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {matchedFaqs.length > 0 && (
            <div>
              <h3 className="font-label text-label-sm text-light-on-surface-variant uppercase mb-2">
                FAQs
              </h3>
              <div className="flex flex-col gap-1.5">
                {matchedFaqs.map((faq) => (
                  <a
                    key={faq.question}
                    href="#faqs"
                    onClick={onClose}
                    className="p-2.5 rounded-sm border border-light-outline-variant hover:bg-light-surface-container-low"
                  >
                    <div className="font-title text-title-md text-light-on-surface">
                      {faq.question}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface InstitutionalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function InstitutionalModal({ isOpen, onClose }: InstitutionalModalProps) {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [solution, setSolution] = useState('Prime FX Liquidity & FIX API');
  const [sent, setSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.includes('@')) return;
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-footer-surface/70 p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-label="Tirth FX Institutional & Partners"
    >
      <div className="w-full max-w-lg bg-light-surface rounded-lg border border-light-outline-variant shadow-xl overflow-hidden">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
          <h2 className="font-headline text-title-lg text-light-on-surface">
            Institutional &amp; Partners Desk
          </h2>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              onClose();
            }}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {sent ? (
          <div className="p-gutter-lg flex flex-col gap-gutter-md">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              Institutional inquiry submitted
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Our Institutional Markets Desk (<span className="text-light-primary">sharmatm2023@gmail.com</span>) will respond to{' '}
              <strong className="text-light-on-surface">{company}</strong> regarding {solution}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                onClose();
              }}
              className="h-10 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-gutter-lg flex flex-col gap-gutter-md">
            <p className="font-body text-body-md text-light-on-surface-variant">
              Multi-bank FX liquidity, FIX 4.4 / OpenAPI connectivity, and white-label execution infrastructure for funds, banks, and brokers.
            </p>
            <div>
              <label htmlFor="inst-org" className="block font-label text-label-sm text-light-on-surface mb-1">
                Institution / Firm Name
              </label>
              <input
                id="inst-org"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Meridian Capital Partners"
                className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-md"
              />
            </div>
            <div>
              <label htmlFor="inst-email" className="block font-label text-label-sm text-light-on-surface mb-1">
                Corporate Email
              </label>
              <input
                id="inst-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="desk@institution.com"
                className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-md"
              />
            </div>
            <div>
              <label htmlFor="inst-sol" className="block font-label text-label-sm text-light-on-surface mb-1">
                Solution Interest
              </label>
              <select
                id="inst-sol"
                value={solution}
                onChange={(e) => setSolution(e.target.value)}
                className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-md"
              >
                <option>Prime FX Liquidity &amp; FIX API</option>
                <option>OpenAPI &amp; Algorithmic Execution</option>
                <option>Introducing Broker / White Label</option>
                <option>Treasury &amp; Corporate Hedging</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full h-10 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
            >
              Request institutional desk callback
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

interface CallbackFormProps {
  onSuccessClose?: () => void;
  compact?: boolean;
}

export function CallbackForm({ onSuccessClose, compact = false }: CallbackFormProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredTime, setPreferredTime] = useState('Morning (08:00–12:00 UTC)');
  const [topic, setTopic] = useState('FX Spot & Margin Accounts');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [emailDispatchNote, setEmailDispatchNote] = useState<string>('');

  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanPhone.length < 7) {
      setError('Please enter a valid phone number including country or area code.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      const response = await fetch('/api/callback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, phone, email, preferredTime, topic, notes }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        referenceId?: string;
        error?: string;
        emailStatus?: {
          configured?: boolean;
          clientSent?: boolean;
          ownerSent?: boolean;
        };
      };
      if (response.ok) {
        setSubmittedRef(
          data.referenceId ?? `CB-${Math.floor(100000 + Math.random() * 900000)}`
        );
        if (data.emailStatus?.clientSent && data.emailStatus?.ownerSent) {
          setEmailDispatchNote(
            `Email notifications with subject "call back for forex trading" sent to ${email} and sharmatm2023@gmail.com.`
          );
        } else {
          setEmailDispatchNote(
            `Request logged for ${email} and Tirth FX desk (sharmatm2023@gmail.com).`
          );
        }
      } else {
        setError(data.error ?? 'Unable to schedule callback. Please verify your details.');
      }
    } catch {
      setError('Unable to reach the callback service right now. Please try again or email sharmatm2023@gmail.com.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedRef) {
    return (
      <div className="flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-sm text-success">
          <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
            call_received
          </span>
          <h3 className="font-headline text-title-lg text-light-on-surface">
            Call back scheduled
          </h3>
        </div>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          Thank you, <strong className="text-light-on-surface">{fullName}</strong>. A Tirth FX specialist will call you at{' '}
          <span className="font-mono text-light-on-surface">{phone}</span> during{' '}
          <strong className="text-light-on-surface">{preferredTime}</strong> regarding{' '}
          {topic}.
        </p>
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Reference ID: <span className="font-mono text-light-primary">{submittedRef}</span> · {emailDispatchNote}
        </p>
        <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setFullName('');
              setPhone('');
              setEmail('');
              setNotes('');
            }}
            className="h-10 px-gutter-lg rounded-sm border border-light-outline bg-light-surface text-light-primary font-label text-label-lg hover:bg-light-surface-container-low cursor-pointer"
          >
            Submit another request
          </button>
          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="h-10 px-gutter-lg rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
            >
              Done
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div>
          <label
            htmlFor={compact ? 'cb-modal-name' : 'cb-inline-name'}
            className="block font-label text-label-sm text-light-on-surface mb-1"
          >
            Full name
          </label>
          <input
            id={compact ? 'cb-modal-name' : 'cb-inline-name'}
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Morgan"
            className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-md text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          />
        </div>
        <div>
          <label
            htmlFor={compact ? 'cb-modal-phone' : 'cb-inline-phone'}
            className="block font-label text-label-sm text-light-on-surface mb-1"
          >
            Phone number
          </label>
          <input
            id={compact ? 'cb-modal-phone' : 'cb-inline-phone'}
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+44 20 7946 0192"
            className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-mono text-body-md text-light-on-surface tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <div>
          <label
            htmlFor={compact ? 'cb-modal-email' : 'cb-inline-email'}
            className="block font-label text-label-sm text-light-on-surface mb-1"
          >
            Email address
          </label>
          <input
            id={compact ? 'cb-modal-email' : 'cb-inline-email'}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-md text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          />
        </div>
        <div>
          <label
            htmlFor={compact ? 'cb-modal-time' : 'cb-inline-time'}
            className="block font-label text-label-sm text-light-on-surface mb-1"
          >
            Preferred call window
          </label>
          <select
            id={compact ? 'cb-modal-time' : 'cb-inline-time'}
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-md text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
          >
            <option>Morning (08:00–12:00 UTC)</option>
            <option>Afternoon (12:00–17:00 UTC)</option>
            <option>Evening (17:00–21:00 UTC)</option>
            <option>Anytime during market hours</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor={compact ? 'cb-modal-topic' : 'cb-inline-topic'}
          className="block font-label text-label-sm text-light-on-surface mb-1"
        >
          Topic
        </label>
        <select
          id={compact ? 'cb-modal-topic' : 'cb-inline-topic'}
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full h-10 px-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-md text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        >
          <option>FX Spot &amp; Margin Accounts</option>
          <option>Commodities, Metals &amp; Energy Trading</option>
          <option>Platform Walkthrough &amp; Charting</option>
          <option>Professional &amp; Tiered Margin</option>
          <option>Institutional &amp; API Liquidity</option>
          <option>General Account Inquiry</option>
        </select>
      </div>

      <div>
        <label
          htmlFor={compact ? 'cb-modal-notes' : 'cb-inline-notes'}
          className="block font-label text-label-sm text-light-on-surface mb-1"
        >
          Message (optional)
        </label>
        <textarea
          id={compact ? 'cb-modal-notes' : 'cb-inline-notes'}
          rows={compact ? 2 : 3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Let us know any specific currency pairs, account tiers, or questions..."
          className="w-full p-3 rounded-sm border border-light-outline bg-light-surface font-body text-body-md text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
        />
      </div>

      {error && (
        <p className="font-body text-body-sm text-light-error" role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto sm:self-start inline-flex items-center justify-center gap-gutter-sm h-11 px-gutter-xl rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change cursor-pointer disabled:opacity-60"
      >
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          phone_callback
        </span>
        <span>{submitting ? 'Submitting...' : 'Request a call back'}</span>
      </button>
    </form>
  );
}

interface CallbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CallbackModal({ isOpen, onClose }: CallbackModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-footer-surface/70 p-gutter-md overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Request a call back"
    >
      <div className="w-full max-w-lg bg-light-surface rounded-lg border border-light-outline-variant shadow-xl overflow-hidden my-auto">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between bg-light-surface-container-low">
          <div>
            <h2 className="font-headline text-title-lg text-light-on-surface">
              Request a call back
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Speak directly with a Tirth FX client specialist.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close callback modal"
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="p-gutter-lg">
          <CallbackForm compact onSuccessClose={onClose} />
        </div>
      </div>
    </div>
  );
}

