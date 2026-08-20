import React from 'react';

// Deliberately minimal: Today + prev/next + the current visible range.
// Settings/view-switching are out of scope for V0.5 -- the calendar stays
// the visual focus.
export default function TopNav({ rangeLabel, onToday, onPrev, onNext }) {
  return (
    <div className="topnav">
      <div className="brand">
        <span className="brand-mark" aria-hidden="true" />
        Dough Planner
      </div>
      <div className="nav-controls">
        <button className="btn-today" onClick={onToday}>
          Today
        </button>
        <button className="btn-arrow" onClick={onPrev} aria-label="Scroll to earlier dates">
          ‹
        </button>
        <div className="date-range">{rangeLabel || '—'}</div>
        <button className="btn-arrow" onClick={onNext} aria-label="Scroll to later dates">
          ›
        </button>
      </div>
      <div className="nav-secondary">
        <div className="dot-menu">⋯</div>
      </div>
    </div>
  );
}
