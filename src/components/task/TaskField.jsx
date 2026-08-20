import React, { useState } from 'react';
import { INGREDIENT_TYPES } from '../ingredients/ingredientDefinitions.js';
import { uid } from '../../utils/id.js';

function ChecklistInput({ value, onChange }) {
  const items = Array.isArray(value) ? value : [];
  const [draft, setDraft] = useState('');

  function addItem() {
    const text = draft.trim();
    if (!text) return;
    onChange([...items, { id: uid('chk'), text, done: false }]);
    setDraft('');
  }

  return (
    <div>
      {items.length > 0 && (
        <div className="checklist-items">
          {items.map((item) => (
            <div className="checklist-item" key={item.id}>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() =>
                  onChange(items.map((it) => (it.id === item.id ? { ...it, done: !it.done } : it)))
                }
              />
              <span style={{ flex: 1, textDecoration: item.done ? 'line-through' : 'none', opacity: item.done ? 0.55 : 1 }}>
                {item.text}
              </span>
              <button
                type="button"
                className="checklist-remove"
                aria-label={`Remove ${item.text}`}
                onClick={() => onChange(items.filter((it) => it.id !== item.id))}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="checklist-add">
        <input
          className="task-field-input"
          type="text"
          placeholder="Add item…"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addItem();
            }
          }}
          onBlur={addItem}
        />
      </div>
    </div>
  );
}

// One active ingredient inside the Task Detail composition area: a label,
// an editable value appropriate to its type, and a subtle remove affordance
// (visible on hover, never a heavy destructive button).
export default function TaskField({ def, value, onChange, onRemove }) {
  let input;

  switch (def.type) {
    case INGREDIENT_TYPES.DURATION:
      input = (
        <select className="task-field-input" value={value ?? def.defaultValue} onChange={(e) => onChange(Number(e.target.value))}>
          {def.options.map((h) => (
            <option key={h} value={h}>
              {h < 1 ? `${Math.round(h * 60)} min` : Number.isInteger(h) ? `${h} hr` : `${h.toFixed(1)} hr`}
            </option>
          ))}
        </select>
      );
      break;
    case INGREDIENT_TYPES.DATETIME:
      input = (
        <input
          className="task-field-input"
          type="datetime-local"
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
        />
      );
      break;
    case INGREDIENT_TYPES.SELECT:
      input = (
        <select className="task-field-input" value={value ?? def.defaultValue} onChange={(e) => onChange(e.target.value)}>
          {def.options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      );
      break;
    case INGREDIENT_TYPES.TEXTAREA:
      input = (
        <textarea
          className="task-field-input"
          placeholder={def.placeholder}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
        />
      );
      break;
    case INGREDIENT_TYPES.TOGGLE:
      input = (
        <label className="task-field-toggle">
          <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          {value ? 'Allowed' : 'Not allowed'}
        </label>
      );
      break;
    case INGREDIENT_TYPES.CHECKLIST:
      input = <ChecklistInput value={value} onChange={onChange} />;
      break;
    default:
      input = (
        <input
          className="task-field-input"
          type="text"
          placeholder={def.placeholder}
          value={value || ''}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }

  return (
    <div className="task-field">
      <div className="task-field-main">
        <div className="task-field-label">{def.label}</div>
        {input}
      </div>
      <button type="button" className="task-field-remove" aria-label={`Remove ${def.label}`} onClick={onRemove}>
        ×
      </button>
    </div>
  );
}
