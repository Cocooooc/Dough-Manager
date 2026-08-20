import React from 'react';
import DoughSource from './DoughSource.jsx';
import TrashZone from './TrashZone.jsx';

// Static placeholder pills demonstrating the "things I might want to do"
// visual language. Not wired to task state in V0.5 -- only the Dough
// source creates real tasks (see CalendarView's drop handling).
const PLACEHOLDER_ITEMS = [
  { label: 'Read', left: '2%', top: '18%', rotate: '-2deg' },
  { label: 'Assignment draft', left: '16%', top: '58%', rotate: '1.5deg' },
  { label: 'Call mom', left: '38%', top: '10%', rotate: '-1deg' },
  { label: 'Groceries', left: '33%', top: '55%', rotate: '2deg' },
];

export default function Basket({ height }) {
  return (
    <div className="basket" style={{ height }}>
      <div className="basket-label">Basket</div>
      <div className="basket-field">
        {PLACEHOLDER_ITEMS.map((item) => (
          <div
            key={item.label}
            className="basket-item"
            style={{ left: item.left, top: item.top, transform: `rotate(${item.rotate})` }}
          >
            {item.label}
          </div>
        ))}
      </div>
      <div className="basket-row">
        <DoughSource />
        <TrashZone />
      </div>
    </div>
  );
}
