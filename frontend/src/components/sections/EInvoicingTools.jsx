import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Info,
  RotateCcw,
} from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { eInvoicingChecklistItems } from '../../data/eInvoicing';
import { cn } from '../../utils/helpers';

/**
 * Compute preliminary E-Invoicing applicability result.
 * Explicitly does NOT treat VAT registration status alone as determining eligibility.
 */
function evaluateEligibility({ revenue, transactionType, vatRegistered }) {
  const isLarge = revenue === '50m-or-above';
  const deadlineNote = isLarge
    ? 'Phase 1 — Mandatory implementation: 1 January 2027'
    : 'Phase 2 — ASP appointment deadline: 31 March 2027 · Mandatory implementation: 1 July 2027';

  const vatNote =
    vatRegistered === 'no'
      ? 'Note: Being non-VAT-registered does not automatically exempt your business. Eligibility depends on whether your transactions fall in scope and whether any specific regulatory exclusion applies.'
      : 'Note: VAT registration alone does not determine E-Invoicing applicability; each transaction stream should be reviewed against applicable exclusions.';

  if (transactionType === 'b2c-only') {
    return {
      status: 'excluded',
      badge: 'Likely Currently Excluded',
      title: 'Currently outside mandatory scope (subject to review)',
      summary:
        'Businesses exclusively conducting B2C transactions are currently excluded from mandatory UAE E-Invoicing under the present rollout framework. If you start issuing any B2B or B2G invoices in future, those transactions will need to be assessed.',
      timeline: 'Monitor future regulatory updates for B2C transactions.',
      vatNote,
    };
  }

  if (transactionType === 'mixed') {
    return {
      status: 'in-scope',
      badge: 'Likely Partially In Scope',
      title: 'Assess your B2B / B2G and B2C streams separately',
      summary:
        'Because your business conducts a combination of transaction types, your B2B and B2G transactions are likely in scope for mandatory UAE E-Invoicing (subject to specific exclusions), while direct B2C retail transactions are currently excluded.',
      timeline: deadlineNote,
      vatNote,
    };
  }

  const label = transactionType === 'b2g' ? 'B2G' : 'B2B';
  return {
    status: 'in-scope',
    badge: 'Likely In Scope',
    title: `Your ${label} transactions are likely covered`,
    summary: `Businesses conducting ${label} commercial transactions in the UAE are generally within the scope of the E-Invoicing framework, subject to specific exclusions under the regulations. Your revenue tier determines your target implementation phase.`,
    timeline: deadlineNote,
    vatNote,
  };
}

function OptionGroup({ legend, name, options, value, onChange }) {
  return (
    <fieldset>
      <legend className="text-sm font-bold text-[#061535]">{legend}</legend>
      <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <label
              key={opt.value}
              className={cn(
                'flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200',
                selected
                  ? 'border-[#105991] bg-[#18BDEB]/10 text-[#061535] shadow-xs'
                  : 'border-[#061535]/12 bg-white text-[#061535]/78 hover:border-[#105991]/45 hover:bg-[#F4F8FC]'
              )}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={selected}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              <span
                aria-hidden="true"
                className={cn(
                  'flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border transition-colors',
                  selected
                    ? 'border-[#105991] bg-[#105991]'
                    : 'border-[#061535]/30 bg-white'
                )}
              >
                {selected && <span className="h-2 w-2 rounded-full bg-white" />}
              </span>
              <span>{opt.label}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function EInvoicingEligibilityChecker() {
  const [revenue, setRevenue] = useState('');
  const [transactionType, setTransactionType] = useState('');
  const [vatRegistered, setVatRegistered] = useState('');
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!revenue || !transactionType || !vatRegistered) {
      setError('Please answer all three questions before checking eligibility.');
      return;
    }
    setError('');
    setResult(evaluateEligibility({ revenue, transactionType, vatRegistered }));
  };

  const handleReset = () => {
    setRevenue('');
    setTransactionType('');
    setVatRegistered('');
    setError('');
    setResult(null);
  };

  return (
    <div className="rounded-3xl border border-[#105991]/14 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-34px_rgba(6,21,53,0.16)]">
      <form onSubmit={handleSubmit} className="space-y-6">
        <OptionGroup
          legend="Question 1: What is your annual business revenue?"
          name="einv-revenue"
          value={revenue}
          onChange={(val) => {
            setRevenue(val);
            setError('');
          }}
          options={[
            { value: 'below-50m', label: 'Below AED 50 million' },
            { value: '50m-or-above', label: 'AED 50 million or above' },
          ]}
        />

        <OptionGroup
          legend="Question 2: What type of transactions does your business conduct?"
          name="einv-transactions"
          value={transactionType}
          onChange={(val) => {
            setTransactionType(val);
            setError('');
          }}
          options={[
            { value: 'b2b', label: 'B2B' },
            { value: 'b2c-only', label: 'B2C only' },
            { value: 'b2g', label: 'B2G' },
            { value: 'mixed', label: 'Combination of transaction types' },
          ]}
        />

        <OptionGroup
          legend="Question 3: Is your business VAT registered?"
          name="einv-vat"
          value={vatRegistered}
          onChange={(val) => {
            setVatRegistered(val);
            setError('');
          }}
          options={[
            { value: 'yes', label: 'Yes' },
            { value: 'no', label: 'No' },
          ]}
        />

        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-900"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="submit"
            className="group inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-[#105991] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-300 hover:bg-[#061535]"
          >
            <span>Check Eligibility</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          {(result || revenue || transactionType || vatRegistered) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#061535]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#061535]/75 transition-colors hover:border-[#105991] hover:text-[#105991]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </form>

      {result && (
        <div
          id="eligibility-result"
          aria-live="polite"
          className={cn(
            'mt-7 rounded-2xl border p-5 sm:p-6',
            result.status === 'in-scope'
              ? 'border-[#105991]/25 bg-[#F4F8FC]'
              : 'border-[#061535]/14 bg-[#F8FAFC]'
          )}
        >
          <span
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em]',
              result.status === 'in-scope'
                ? 'bg-emerald-100 text-emerald-800'
                : 'bg-slate-200 text-slate-700'
            )}
          >
            {result.status === 'in-scope' ? (
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Info className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {result.badge}
          </span>

          <h3 className="mt-3 text-xl font-bold text-[#061535]">{result.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#061535]/78">{result.summary}</p>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#18BDEB]/35 bg-white px-4 py-3 text-sm font-semibold text-[#061535]">
            <CalendarClock
              className="mt-0.5 h-4 w-4 shrink-0 text-[#105991]"
              aria-hidden="true"
            />
            <span>{result.timeline}</span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#061535]/70">{result.vatNote}</p>

          <p className="mt-2.5 text-xs font-medium leading-relaxed text-[#061535]/65">
            Disclaimer: This is a preliminary assessment only. Individual applicability
            depends on your exact business activities and specific regulatory exclusions
            under applicable UAE E-Invoicing rules.
          </p>

          <div className="mt-5">
            <a
              href={siteConfig.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#061535] px-5 py-2 text-sm font-bold text-white transition-all duration-300 hover:bg-[#105991]"
            >
              <span>Book a Free Eligibility Consultation</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export function EInvoicingReadinessChecklist() {
  const [checkedIds, setCheckedIds] = useState([]);
  const total = eInvoicingChecklistItems.length;
  const completed = checkedIds.length;
  const progressPct = Math.round((completed / total) * 100);

  const toggleItem = (id) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="rounded-3xl border border-[#105991]/14 bg-white p-6 sm:p-8 shadow-[0_24px_60px_-34px_rgba(6,21,53,0.14)]">
      {/* Preparation Progress Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#105991]">
            Preparation Progress
          </p>
          <p className="mt-1 text-2xl font-extrabold tracking-tight text-[#061535] tabular-nums">
            {progressPct}%{' '}
            <span className="text-sm font-semibold text-[#061535]/55">
              ({completed} of {total} items selected)
            </span>
          </p>
        </div>

        {completed > 0 && (
          <button
            type="button"
            onClick={() => setCheckedIds([])}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#105991] hover:text-[#061535]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear checklist</span>
          </button>
        )}
      </div>

      {/* Animated Progress Bar */}
      <div
        role="progressbar"
        aria-label="E-Invoicing preparation progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPct}
        className="mt-4 h-3 overflow-hidden rounded-full bg-[#E6EFF8]"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#105991] to-[#18BDEB] transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <p className="mt-2.5 text-xs text-[#061535]/60">
        This tracker shows internal preparation progress only and is not official
        compliance certification.
      </p>

      {/* Interactive Checklist Items */}
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {eInvoicingChecklistItems.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              role="checkbox"
              aria-checked={isChecked}
              onClick={() => toggleItem(item.id)}
              className={cn(
                'flex cursor-pointer items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200',
                isChecked
                  ? 'border-[#105991] bg-[#18BDEB]/10 text-[#061535]'
                  : 'border-[#061535]/10 bg-[#F8FBFF] text-[#061535]/82 hover:border-[#105991]/40 hover:bg-white'
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  'flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-md border transition-colors',
                  isChecked
                    ? 'border-[#105991] bg-[#105991] text-white'
                    : 'border-[#061535]/28 bg-white'
                )}
              >
                {isChecked && <Check className="h-3.5 w-3.5" strokeWidth={2.8} />}
              </span>
              <span className="text-sm font-semibold leading-snug">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
