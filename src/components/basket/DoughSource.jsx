import React from 'react';

export const NEW_DOUGH_DRAG_TYPE = 'application/x-new-dough';

// The temporary Dough placeholder users drag onto the calendar to start
// creating a task. Easy to swap for a real asset later -- everything about
// its visual is contained in this one component + the .dough-object rule in
// basket.css.
export default function DoughSource() {
  function handleDragStart(e) {
    e.dataTransfer.setData(NEW_DOUGH_DRAG_TYPE, '1');
    e.dataTransfer.effectAllowed = 'copy';
  }

  return (
    <div className="dough-source">
      <div
        className="dough-object"
        draggable
        onDragStart={handleDragStart}
        role="button"
        tabIndex={0}
        aria-label="Drag Dough onto the calendar to create a task"
      >
        +
      </div>
      <div className="dough-caption">
        <div className="dough-title">Dough</div>
        <div className="dough-sub">drag onto the planner</div>
      </div>
    </div>
  );
}
