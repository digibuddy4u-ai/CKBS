import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import Container from '../ui/Container';
import TextReveal from '../animations/TextReveal';
import DeadlineClock from './DeadlineClock';
import {
  computeDeadlineSchedule,
  VAT_CYCLE_OPTIONS,
  YEAR_END_OPTIONS,
} from '../../data/deadlines';
import { scrollToSection } from '../../utils/helpers';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function TaxTools({ introReady = true }) {
  const sectionRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const [yearEndMonth, setYearEndMonth] = useState(12);
  const [vatCycle, setVatCycle] = useState('mar');
  const [selectedDeadlineId, setSelectedDeadlineId] = useState(null);
  const [isInView, setIsInView] = useState(false);
  const [displayDays, setDisplayDays] = useState(0);

  const schedule = useMemo(
    () =>
      computeDeadlineSchedule({
        yearEndMonth,
        vatCycle,
      }),
    [yearEndMonth, vatCycle]
  );

  const clockRun = reducedMotion || (introReady && isInView);
  const targetDays = schedule.primary.daysLeft;

  // Trigger watch hand sweep, arc draw, jewel pop & left choreography on scroll/refresh arrival
  useEffect(() => {
    if (reducedMotion || isInView) return undefined;

    const node = sectionRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, isInView]);

  // Smooth count-up of days numeral on arrival or dropdown change
  useEffect(() => {
    if (!clockRun) return undefined;
    if (reducedMotion) {
      return undefined;
    }

    const startVal = 0;
    const duration = 1250;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayDays(Math.round(startVal + (targetDays - startVal) * eased));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [clockRun, targetDays, reducedMotion]);

  const activeId =
    selectedDeadlineId &&
    schedule.allDeadlines.some((item) => item.id === selectedDeadlineId)
      ? selectedDeadlineId
      : schedule.primary.id;

  const shownDays = reducedMotion ? targetDays : displayDays;

  const handleYearEndChange = (nextMonth) => {
    setYearEndMonth(Number(nextMonth));
    setSelectedDeadlineId(null);
  };

  const handleVatChange = (nextCycle) => {
    setVatCycle(nextCycle);
    setSelectedDeadlineId(null);
  };

  const handleCtaClick = (event) => {
    if (scrollToSection('#contact')) {
      event.preventDefault();
    }
  };

  return (
    <section
      id="tax-tools"
      ref={sectionRef}
      aria-labelledby="deadline-clock-heading"
      className="ckbs-deadline-section"
    >
      <Container>
        <div className="ckbs-deadline-grid">
          {/* Left: Countdown, Interactive Controls, Upcoming Rows & CTA */}
          <div className="ckbs-deadline-words" data-run={clockRun}>
            <h2 id="deadline-clock-heading" className="ckbs-deadline-title">
              <TextReveal delay={0.04}>
                <span className="block">The next deadline is</span>
                <span className="block">closer than it looks.</span>
              </TextReveal>
            </h2>

            {/* Next Deadline Hero Countdown Card */}
            <div className="ckbs-deadline-count">
              <div className="ckbs-deadline-count-num">
                <span className="ckbs-deadline-days">{shownDays}</span>
                <span className="ckbs-deadline-unit">
                  {targetDays === 1 ? 'day' : 'days'}
                </span>
              </div>

              <div className="ckbs-deadline-count-text">
                <div className="ckbs-deadline-count-title">
                  {schedule.primary.cardTitle}
                </div>
                <div className="ckbs-deadline-count-meta">
                  Due {schedule.primary.fullDateLabel}
                  {schedule.primary.scope ? ` · ${schedule.primary.scope}` : ''}
                </div>
              </div>
            </div>

            {/* Interactive Controls */}
            <div className="ckbs-deadline-controls">
              <label className="ckbs-deadline-control">
                <span className="ckbs-deadline-label">Year ends</span>
                <span className="ckbs-select-wrap">
                  <select
                    aria-label="Financial year end month"
                    value={yearEndMonth}
                    onChange={(e) => handleYearEndChange(e.target.value)}
                    className="ckbs-select"
                  >
                    {YEAR_END_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="ckbs-select-chev h-4 w-4"
                    aria-hidden="true"
                  />
                </span>
              </label>

              <label className="ckbs-deadline-control">
                <span className="ckbs-deadline-label">VAT quarters end</span>
                <span className="ckbs-select-wrap">
                  <select
                    aria-label="VAT return quarter schedule"
                    value={vatCycle}
                    onChange={(e) => handleVatChange(e.target.value)}
                    className="ckbs-select"
                  >
                    {VAT_CYCLE_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="ckbs-select-chev h-4 w-4"
                    aria-hidden="true"
                  />
                </span>
              </label>
            </div>

            {/* Upcoming Deadlines List */}
            <ol className="ckbs-after-list" aria-label="Upcoming UAE deadlines">
              {schedule.upcomingRows.map((row, idx) => {
                const isActive = activeId === row.id;
                return (
                  <li
                    key={row.id}
                    data-on={isActive}
                    style={{ '--i': idx }}
                    onMouseEnter={() => setSelectedDeadlineId(row.id)}
                    onMouseLeave={() => setSelectedDeadlineId(null)}
                    onClick={() => setSelectedDeadlineId(row.id)}
                    className="ckbs-after-row"
                  >
                    <span className="ckbs-after-date">
                      <span className="ckbs-after-date-inner">
                        {row.dateLabel}
                      </span>
                    </span>
                    <span className="ckbs-after-title">
                      <span className="ckbs-after-kind">{row.rowKind}</span>
                      {row.scope && (
                        <span className="ckbs-after-scope">{row.scope}</span>
                      )}
                    </span>
                    <span className="ckbs-after-in">
                      {row.daysLeft} {row.daysLeft === 1 ? 'day' : 'days'}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Primary CTA */}
            <div className="ckbs-deadline-cta-wrap mt-7">
              <a
                href="#contact"
                onClick={handleCtaClick}
                className="group inline-flex min-h-[52px] items-center gap-3.5 rounded-full bg-[#105991] py-2 pr-2.5 pl-6 text-[14.5px] font-semibold text-white shadow-[0_14px_30px_-10px_rgba(24,189,235,0.45)] transition-all duration-300 hover:bg-[#18bdeb] hover:text-[#061535]"
              >
                <span>Hand us the calendar</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#061535] transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          {/* Right: Interactive Chronograph Clock */}
          <div>
            <DeadlineClock
              schedule={schedule}
              yearEndMonth={yearEndMonth}
              activeDeadlineId={activeId}
              onSelectDeadline={setSelectedDeadlineId}
              onYearEndChange={handleYearEndChange}
              isInView={clockRun}
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
