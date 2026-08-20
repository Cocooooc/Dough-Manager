import React from 'react';
import { START_HOUR, END_HOUR, HOUR_HEIGHT, TOTAL_HOURS } from './calendarConfig.js';
import { fmtHourLabel } from '../../utils/time.js';

// Pinned to the left edge (position:sticky) so it stays visible while the
// date strip scrolls horizontally underneath the days. The current-time dot
// lives here (see CurrentTimeIndicator for the matching line in the days
// area) so it stays anchored at the axis/day boundary regardless of scroll.
export default function TimeAxis({ nowY, showNow }) {
  const totalHeight = TOTAL_HOURS * HOUR_HEIGHT;
  const hours = [];
  for (let h = START_HOUR; h < END_HOUR; h++) hours.push(h);

  return (
    <div className="time-axis" style={{ height: totalHeight }}>
      {hours.map((h) => (
        <div key={h} className="hour-label" style={{ top: (h - START_HOUR) * HOUR_HEIGHT }}>
          {fmtHourLabel(h)}
        </div>
      ))}
      {showNow && <div className="now-dot" style={{ top: nowY }} />}
    </div>
  );
}
