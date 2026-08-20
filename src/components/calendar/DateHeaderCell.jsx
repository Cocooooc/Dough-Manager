import React from 'react';
import { weekdayShort } from '../../utils/date.js';

export default function DateHeaderCell({ date, isToday }) {
  return (
    <div className={`day-header${isToday ? ' is-today' : ''}`}>
      <div className="weekday">{weekdayShort(date)}</div>
      <div className="date-num">{date.getDate()}</div>
    </div>
  );
}
