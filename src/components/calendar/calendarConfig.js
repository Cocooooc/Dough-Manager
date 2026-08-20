// Shared calendar geometry. Every component that needs to convert between
// time/date and pixels imports from here so the values can't drift apart --
// this is the same "single source of truth" rule the current-time indicator
// and initial scroll rely on.

export const START_HOUR = 6; // 6:00 AM
export const END_HOUR = 24; // midnight
export const TOTAL_HOURS = END_HOUR - START_HOUR;
export const HOUR_HEIGHT = 68; // px per hour
export const TOP_PADDING = 22; // px breathing room above the first hour line (kept in sync with .timeline in calendar.css)

export const DAY_COL_WIDTH = 112; // px, also set as the --day-col-width CSS var
export const AXIS_WIDTH = 58; // px, matches .time-axis / .axis-spacer width in calendar.css

export const INITIAL_TIME_FRACTION = 0.3; // "now" lands ~30% down the visible calendar viewport
export const TODAY_DATE_FRACTION = 0.15; // "today" lands near the left third of the visible date range

export const FADE_DISTANCE = 110; // px of grid (hour/day lines) that dissolve near the Basket

export const RANGE_DAYS_BEFORE = 45;
export const RANGE_DAYS_AFTER = 120;

export const BASKET_MIN_HEIGHT = 150;
export const CALENDAR_MIN_HEIGHT = 200;
export const DEFAULT_BASKET_HEIGHT = 236;
