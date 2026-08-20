import React from 'react';
import { fmtHourLabel } from '../../utils/time.js';

// A scheduled task block on the calendar. Selection is a subtle ring, not a
// saturated fill change, so the user always knows what's being edited
// without the calendar getting visually loud. Existing Dough blocks aren't
// draggable in V0.5 -- only *creating* a new one via the Basket's Dough
// source is in scope.
export default function Dough({ task, top, height, isSelected, isPast, onSelect }) {
  const isShort = height < 40;
  const endHour = task.start + task.durationHours;
  const classes = [
    'task-block',
    `c-${task.color}`,
    isSelected ? 'is-selected' : '',
    isShort ? 'is-short' : '',
    isPast ? 'is-past' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={classes}
      style={{ top, height }}
      role="button"
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(task.id);
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(task.id);
        }
      }}
    >
      <div className="t-title">{task.title}</div>
      <div className="t-time">
        {fmtHourLabel(task.start).replace(' ', '')} – {fmtHourLabel(endHour).replace(' ', '')}
      </div>
    </div>
  );
}
