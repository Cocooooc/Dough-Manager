import React, { forwardRef } from 'react';
import { START_HOUR, END_HOUR, HOUR_HEIGHT, TOTAL_HOURS, DAY_COL_WIDTH } from './calendarConfig.js';

// Hour lines + day separators, bundled into one layer so CalendarView can
// fade both together (near the Basket boundary) with a single CSS mask,
// independently of the task blocks which must always stay fully visible.
// The mask itself is set imperatively via `ref` (see CalendarView) since it
// needs to update on every scroll frame -- routing that through React state
// would mean a re-render per scroll tick for no benefit.
const GridLines = forwardRef(function GridLines({ numDays }, ref) {
  const totalHeight = TOTAL_HOURS * HOUR_HEIGHT;
  const lines = [];
  for (let h = START_HOUR; h <= END_HOUR; h++) {
    const top = (h - START_HOUR) * HOUR_HEIGHT;
    lines.push(<div key={`h${h}`} className="hour-line" style={{ top }} />);
    if (h < END_HOUR) {
      lines.push(<div key={`hh${h}`} className="half-hour-line" style={{ top: top + HOUR_HEIGHT / 2 }} />);
    }
  }

  const dayLines = [];
  for (let i = 1; i < numDays; i++) {
    dayLines.push(<div key={`d${i}`} className="day-line" style={{ left: i * DAY_COL_WIDTH }} />);
  }

  return (
    <div className="grid-lines" ref={ref} style={{ height: totalHeight }}>
      <div className="hour-lines">{lines}</div>
      <div className="day-lines">{dayLines}</div>
    </div>
  );
});

export default GridLines;
