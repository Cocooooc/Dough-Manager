import React from 'react';

// Visually present, intentionally inert -- deletion isn't implemented until
// a later version. Kept as its own component so wiring up drop-to-delete
// later only touches this file.
export default function TrashZone() {
  return (
    <div className="trash-zone">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path
          d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-13"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="trash-label">Trash</span>
    </div>
  );
}
