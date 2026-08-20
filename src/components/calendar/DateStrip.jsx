import React, { forwardRef } from 'react';
import DateHeaderCell from './DateHeaderCell.jsx';
import { sameDay } from '../../utils/date.js';

// The continuous, horizontally-scrollable date header. It lives inside the
// same scroll container as the timeline (see CalendarView) and relies on
// position:sticky (top) to stay pinned while still moving horizontally with
// the rest of the content -- see calendar.css for the full explanation. The
// forwarded ref lets CalendarView measure its rendered height for the
// vertical scroll-position math.
const DateStrip = forwardRef(function DateStrip({ dates, today }, ref) {
  return (
    <div className="header-row" ref={ref}>
      <div className="axis-spacer" />
      {dates.map((d) => (
        <DateHeaderCell key={d.getTime()} date={d} isToday={sameDay(d, today)} />
      ))}
    </div>
  );
});

export default DateStrip;
