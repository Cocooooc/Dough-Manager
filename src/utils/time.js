// Time-of-day helpers. Times are represented as decimal hours (e.g. 14.5 ==
// 2:30 PM) throughout the app -- one simple unit that's easy to convert to
// pixels, labels, or (later) a real schema without juggling multiple
// representations.

export function hoursNow(date = new Date()) {
  return date.getHours() + date.getMinutes() / 60;
}

export function fmtHourLabel(h) {
  const hour = Math.floor(h);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return `${display} ${ampm}`;
}

// e.g. 14.5 -> "2:30 PM", 9 -> "9:00 AM"
export function fmtClockLabel(h) {
  const hour = Math.floor(h);
  const minutes = Math.round((h - hour) * 60);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const display = hour % 12 === 0 ? 12 : hour % 12;
  return `${display}:${String(minutes).padStart(2, '0')} ${ampm}`;
}

// e.g. 1 -> "1 hr", 0.5 -> "30 min", 1.5 -> "1.5 hr"
export function fmtDurationLabel(hours) {
  if (!hours) return '';
  if (hours < 1) return `${Math.round(hours * 60)} min`;
  const isWhole = Number.isInteger(hours);
  return `${isWhole ? hours : hours.toFixed(1)} hr`;
}

export function snapToQuarterHour(h) {
  return Math.round(h * 4) / 4;
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

// -- Calendar coordinate system --------------------------------------------
// Single source of truth for time <-> pixel-y conversion, shared by the
// current-time indicator, task blocks, and the initial/"Today" auto-scroll
// so none of them can drift apart from one another.

export function timeToY(hour, { startHour, hourHeight }) {
  return (hour - startHour) * hourHeight;
}

export function yToTime(y, { startHour, hourHeight }) {
  return startHour + y / hourHeight;
}
