// Date helpers shared by the calendar. Dates are represented as plain JS
// Date objects for arithmetic and as 'YYYY-MM-DD' strings (see toISODate)
// wherever a date is used as a task field or a lookup key -- this keeps
// task data serializable and timezone-stable for the mock/local state.

const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function startOfDay(d) {
  const r = new Date(d);
  r.setHours(0, 0, 0, 0);
  return r;
}

export function addDays(d, n) {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

export function sameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function fromISODate(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function weekdayShort(d) {
  return WEEKDAY_SHORT[d.getDay()];
}

export function weekdayLong(d) {
  return WEEKDAY_LONG[d.getDay()];
}

export function monthDayLabel(d) {
  return `${MONTH_SHORT[d.getMonth()]} ${d.getDate()}`;
}

// e.g. "Aug 20 – Sep 1" (or "Aug 20 – 26" when the range stays in one month)
export function formatDateRangeLabel(start, end) {
  if (start.getMonth() === end.getMonth() && start.getFullYear() === end.getFullYear()) {
    return `${MONTH_SHORT[start.getMonth()]} ${start.getDate()} – ${end.getDate()}`;
  }
  return `${monthDayLabel(start)} – ${monthDayLabel(end)}`;
}

// Builds a contiguous array of Date objects, `before` days back through
// `after` days forward, centered on `center`. Used to seed the horizontally
// scrollable date strip with a generous-but-finite window rather than a
// true infinite scroll (kept simple on purpose for V0.5).
export function generateDateRange(center, before, after) {
  const start = addDays(startOfDay(center), -before);
  const dates = [];
  for (let i = 0; i <= before + after; i++) {
    dates.push(addDays(start, i));
  }
  return dates;
}
