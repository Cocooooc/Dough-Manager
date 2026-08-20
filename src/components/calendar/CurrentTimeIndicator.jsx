import React from 'react';

// The horizontal half of the current-time indicator, spanning the days
// area. Its counterpart dot lives in TimeAxis. Both derive their `top` from
// the same timeToY() call in CalendarView, so they can never drift apart.
export default function CurrentTimeIndicator({ top }) {
  return <div className="now-line" style={{ top }} />;
}
