import React from 'react';

export const INGREDIENT_DRAG_TYPE = 'application/x-ingredient-key';

// One entry in the Ingredients Tray -- addable by click (always available,
// efficient/accessible) or by drag onto the task detail area above.
export default function IngredientItem({ def, onAdd }) {
  function handleDragStart(e) {
    e.dataTransfer.setData(INGREDIENT_DRAG_TYPE, def.key);
    e.dataTransfer.effectAllowed = 'copy';
  }

  return (
    <button
      type="button"
      className="ingredient-chip"
      draggable
      onDragStart={handleDragStart}
      onClick={() => onAdd(def.key)}
    >
      <span className="ingredient-chip-dot" aria-hidden="true" />
      {def.label}
    </button>
  );
}
