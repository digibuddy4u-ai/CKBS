/**
 * UAE Tax & Compliance Deadline Calendar engine.
 * Calculates real-time days remaining, chronological deadline list,
 * and polar coordinates (0° = Jan 1 at 12 o'clock) for the chronograph watch.
 */

export const YEAR_END_OPTIONS = [
  { value: 1, label: 'End of January' },
  { value: 2, label: 'End of February' },
  { value: 3, label: 'End of March' },
  { value: 4, label: 'End of April' },
  { value: 5, label: 'End of May' },
  { value: 6, label: 'End of June' },
  { value: 7, label: 'End of July' },
  { value: 8, label: 'End of August' },
  { value: 9, label: 'End of September' },
  { value: 10, label: 'End of October' },
  { value: 11, label: 'End of November' },
  { value: 12, label: '31 December' },
];

export const VAT_CYCLE_OPTIONS = [
  { value: 'mar', label: 'Mar · Jun · Sep · Dec', dueMonths: [4, 7, 10, 1] },
  { value: 'jan', label: 'Jan · Apr · Jul · Oct', dueMonths: [2, 5, 8, 11] },
  { value: 'feb', label: 'Feb · May · Aug · Nov', dueMonths: [3, 6, 9, 12] },
];

export const MONTHS_SHORT = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
];

const MONTHS_TITLE = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const MS_PER_DAY = 86400000;

function toMidnight(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function getLastDayOfMonth(year, month1to12) {
  return new Date(year, month1to12, 0);
}

function nextMonthEnd(today, month1to12) {
  const thisYear = getLastDayOfMonth(today.getFullYear(), month1to12);
  if (thisYear >= today) return thisYear;
  return getLastDayOfMonth(today.getFullYear() + 1, month1to12);
}

function nextFixedDate(today, month1to12, day) {
  const thisYear = new Date(today.getFullYear(), month1to12 - 1, day);
  if (thisYear >= today) return thisYear;
  return new Date(today.getFullYear() + 1, month1to12 - 1, day);
}

function daysBetween(start, end) {
  return Math.max(0, Math.round((toMidnight(end) - toMidnight(start)) / MS_PER_DAY));
}

function formatShortDate(date) {
  return `${date.getDate()} ${MONTHS_TITLE[date.getMonth()]}`;
}

function formatFullDate(date) {
  return `${date.getDate()} ${MONTHS_TITLE[date.getMonth()]} ${date.getFullYear()}`;
}

function formatWindowDate(date) {
  return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
}

/**
 * Converts a calendar date into degrees around the 12-month dial (0° = Jan 1 at 12 o'clock).
 */
export function dateToCalendarDeg(date) {
  const startOfYear = new Date(date.getFullYear(), 0, 1);
  const nextYear = new Date(date.getFullYear() + 1, 0, 1);
  const progress = (toMidnight(date) - startOfYear) / (nextYear - startOfYear);
  return (progress * 360) % 360;
}

/**
 * Builds the full interactive deadline schedule + watch angles for a given Year-End & VAT Cycle.
 */
export function computeDeadlineSchedule({
  yearEndMonth = 12,
  vatCycle = 'mar',
  now = new Date(),
}) {
  const today = toMidnight(now);
  const vatConfig =
    VAT_CYCLE_OPTIONS.find((item) => item.value === vatCycle) || VAT_CYCLE_OPTIONS[0];

  // 1. Year-End Close
  const closeDate = nextMonthEnd(today, yearEndMonth);
  const closeItem = {
    id: `close-${yearEndMonth}`,
    kind: 'close',
    cardTitle: 'Year end',
    rowKind: 'Year end',
    scope: 'Financial close',
    date: closeDate,
    daysLeft: daysBetween(today, closeDate),
    dateLabel: formatShortDate(closeDate),
    fullDateLabel: formatFullDate(closeDate),
    windowLabel: formatWindowDate(closeDate),
    calendarDeg: dateToCalendarDeg(closeDate),
  };

  // 2. Corporate Tax Return (due 9 months after fiscal year end)
  const ctMonth = ((yearEndMonth - 1 + 9) % 12) + 1;
  const ctDate = nextMonthEnd(today, ctMonth);
  const ctItem = {
    id: `ct-${ctMonth}`,
    kind: 'ct',
    cardTitle: 'Corporate tax return',
    rowKind: 'Corporate tax',
    scope: 'FTA filing',
    date: ctDate,
    daysLeft: daysBetween(today, ctDate),
    dateLabel: formatShortDate(ctDate),
    fullDateLabel: formatFullDate(ctDate),
    windowLabel: formatWindowDate(ctDate),
    calendarDeg: dateToCalendarDeg(ctDate),
  };

  // 3. Four Quarterly VAT Returns (due on the 28th of the month after each quarter)
  const vatItems = vatConfig.dueMonths.map((dueMonth, idx) => {
    const vatDate = nextFixedDate(today, dueMonth, 28);
    return {
      id: `vat-${vatCycle}-${idx}`,
      kind: 'vat',
      cardTitle: 'VAT return',
      rowKind: 'VAT',
      scope: '',
      date: vatDate,
      daysLeft: daysBetween(today, vatDate),
      dateLabel: formatShortDate(vatDate),
      fullDateLabel: formatFullDate(vatDate),
      windowLabel: formatWindowDate(vatDate),
      calendarDeg: dateToCalendarDeg(vatDate),
    };
  });

  // 4. UAE E-Invoicing Go-Live Milestone (1 Jan)
  const einvoiceDate = nextFixedDate(today, 1, 1);
  const einvoiceItem = {
    id: 'einvoice-jan',
    kind: 'einvoice',
    cardTitle: 'E-invoicing goes live',
    rowKind: 'E-invoicing',
    scope: 'Revenue AED 50m+',
    date: einvoiceDate,
    daysLeft: daysBetween(today, einvoiceDate),
    dateLabel: formatShortDate(einvoiceDate),
    fullDateLabel: formatFullDate(einvoiceDate),
    windowLabel: formatWindowDate(einvoiceDate),
    calendarDeg: dateToCalendarDeg(einvoiceDate),
  };

  // Combine & sort chronologically
  const allDeadlines = [closeItem, ctItem, einvoiceItem, ...vatItems].sort(
    (a, b) => a.daysLeft - b.daysLeft
  );

  // Deduplicate exact same-day items when showing "After that" rows cleanly
  const primary = allDeadlines[0];
  const upcomingRows = allDeadlines.slice(1, 3);

  // Bezel rotation: FY starts at the month AFTER yearEndMonth.
  // With yearEndMonth = 12, FY starts JAN (0°). With yearEndMonth = 3, FY starts APR (-90°).
  const fyStartMonthIndex = yearEndMonth % 12; // 0 = JAN, 3 = APR, 6 = JUL
  const bezelRotationDeg = -(fyStartMonthIndex * 30);

  // Today's angle in bezel-rotated space (relative to FY start at 12 o'clock)
  const todayCalendarDeg = dateToCalendarDeg(today);
  const normalize = (deg) => ((deg % 360) + 360) % 360;

  const todayDisplayDeg = normalize(todayCalendarDeg + bezelRotationDeg);
  const primaryDisplayDeg = normalize(primary.calendarDeg + bezelRotationDeg);

  // Elapsed angle from FY start (0°) clockwise to today
  const elapsedDeg = todayDisplayDeg === 0 ? 359 : todayDisplayDeg;

  // Remaining arc from today clockwise to primary deadline
  let remainingSpanDeg = normalize(primaryDisplayDeg - todayDisplayDeg);
  if (remainingSpanDeg < 3) remainingSpanDeg = 4;

  // Map jewels into displayed rotated angles
  const jewels = allDeadlines.map((item, idx) => ({
    ...item,
    orderIndex: idx,
    displayDeg: normalize(item.calendarDeg + bezelRotationDeg),
  }));

  return {
    today,
    primary,
    upcomingRows,
    allDeadlines,
    jewels,
    fyStartMonthIndex,
    bezelRotationDeg,
    todayDisplayDeg,
    primaryDisplayDeg,
    elapsedDeg,
    remainingSpanDeg,
  };
}
