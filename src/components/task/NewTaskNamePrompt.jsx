import React, { useEffect, useRef, useState } from 'react';

// Anchored where the user dropped a new Dough. Confirms into a real task
// only once a non-empty name is given; any other dismissal (Cancel, Escape,
// clicking away with nothing typed) discards the draft entirely so empty
// drag-created tasks never silently persist.
export default function NewTaskNamePrompt({ top, onConfirm, onCancel }) {
  const [name, setName] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function commitOrCancel() {
    const trimmed = name.trim();
    if (trimmed) onConfirm(trimmed);
    else onCancel();
  }

  return (
    <div className="name-prompt" style={{ top }} onClick={(e) => e.stopPropagation()}>
      <input
        ref={inputRef}
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name this Dough…"
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            commitOrCancel();
          }
          if (e.key === 'Escape') {
            e.preventDefault();
            onCancel();
          }
        }}
        onBlur={commitOrCancel}
      />
      <div className="name-prompt-hint">What is this Dough?</div>
      <div className="name-prompt-actions">
        <button type="button" className="btn-cancel" onMouseDown={(e) => e.preventDefault()} onClick={onCancel}>
          Cancel
        </button>
        <button
          type="button"
          className="btn-confirm"
          disabled={!name.trim()}
          onMouseDown={(e) => e.preventDefault()}
          onClick={commitOrCancel}
        >
          Create
        </button>
      </div>
    </div>
  );
}
