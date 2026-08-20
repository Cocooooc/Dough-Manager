import React, { useEffect, useState } from 'react';
import { usePlanner, useSelectedTask } from '../../state/plannerState.jsx';
import { fromISODate, weekdayLong } from '../../utils/date.js';
import { fmtClockLabel } from '../../utils/time.js';
import { INGREDIENTS, getIngredient } from '../ingredients/ingredientDefinitions.js';
import { INGREDIENT_DRAG_TYPE } from '../ingredients/IngredientItem.jsx';
import IngredientsTray from '../ingredients/IngredientsTray.jsx';
import TaskField from './TaskField.jsx';

// Contextual right-side panel for the selected Dough. Two related modes
// live inside it (see ingredients.css / IngredientsTray): the field list
// above shows what the task *has*; the tray, opened on demand, shows what
// can still be *added*. Occupies no layout space at all when nothing is
// selected -- see App.jsx's drawer-slot.
export default function TaskDetailDrawer() {
  const { state, actions } = usePlanner();
  const task = useSelectedTask();
  const [titleDraft, setTitleDraft] = useState(task?.title ?? '');

  useEffect(() => {
    setTitleDraft(task?.title ?? '');
  }, [task?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!task) return null;

  const date = fromISODate(task.date);
  const activeKeys = new Set(Object.keys(task.ingredients));
  const activeFields = INGREDIENTS.filter((def) => activeKeys.has(def.key));

  function commitTitle() {
    const trimmed = titleDraft.trim();
    if (trimmed) actions.updateTitle(task.id, trimmed);
    else setTitleDraft(task.title);
  }

  function handleAddIngredient(key) {
    const def = getIngredient(key);
    actions.addIngredient(task.id, key, def.defaultValue);
    actions.closeIngredientsTray(); // one ingredient at a time, then back to the composition view
  }

  function handleDrop(e) {
    const key = e.dataTransfer.getData(INGREDIENT_DRAG_TYPE);
    if (!key || activeKeys.has(key)) return;
    e.preventDefault();
    handleAddIngredient(key);
  }

  return (
    <div className="task-drawer">
      <div className="drawer-header">
        <input
          className="drawer-title-input"
          value={titleDraft}
          onChange={(e) => setTitleDraft(e.target.value)}
          onBlur={commitTitle}
          onKeyDown={(e) => {
            if (e.key === 'Enter') e.currentTarget.blur();
          }}
          aria-label="Task name"
        />
        <button className="drawer-close" aria-label="Close task details" onClick={actions.closeDrawer}>
          ×
        </button>
      </div>

      <div className="drawer-meta">
        <span className="meta-day">{weekdayLong(date)}</span>
        <span>~ {fmtClockLabel(task.start)}</span>
      </div>

      <div
        className="drawer-body"
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
      >
        <div className="field-list">
          {activeFields.length === 0 && (
            <p className="field-list-empty">No ingredients added yet -- this Dough is good to go as-is.</p>
          )}
          {activeFields.map((def) => (
            <TaskField
              key={def.key}
              def={def}
              value={task.ingredients[def.key]}
              onChange={(value) => actions.updateIngredient(task.id, def.key, value)}
              onRemove={() => actions.removeIngredient(task.id, def.key)}
            />
          ))}
        </div>

        {!state.ingredientsTrayOpen && (
          <button type="button" className="add-ingredient-btn" onClick={actions.openIngredientsTray}>
            + Ingredient
          </button>
        )}

        {state.ingredientsTrayOpen && (
          <IngredientsTray
            activeKeys={activeKeys}
            onAdd={handleAddIngredient}
            onClose={actions.closeIngredientsTray}
          />
        )}
      </div>
    </div>
  );
}
