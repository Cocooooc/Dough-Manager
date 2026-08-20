import React, { useState } from 'react';
import IngredientItem from './IngredientItem.jsx';
import { defaultTierIngredients, moreTierIngredients } from './ingredientDefinitions.js';

// "What can still be added" -- the counterpart to Task Detail's "what's
// already there". Starts small (the 3 most common ingredients) and only
// reveals the rest on request, per the progressive-disclosure requirement.
export default function IngredientsTray({ activeKeys, onAdd, onClose }) {
  const [expanded, setExpanded] = useState(false);

  const defaults = defaultTierIngredients().filter((def) => !activeKeys.has(def.key));
  const more = moreTierIngredients().filter((def) => !activeKeys.has(def.key));
  const nothingLeft = defaults.length === 0 && more.length === 0;

  return (
    <div className="ingredients-tray" data-testid="ingredients-tray">
      <div className="ingredients-tray-header">
        <span className="ingredients-tray-title">Ingredients</span>
        <button type="button" className="ingredients-tray-close" onClick={onClose}>
          Close
        </button>
      </div>
      <p className="ingredients-tray-hint">
        Click, or drag onto the Dough above, to add.
      </p>

      {nothingLeft ? (
        <p className="ingredients-tray-hint">Every ingredient is already on this Dough.</p>
      ) : (
        <div className="ingredient-list">
          {defaults.map((def) => (
            <IngredientItem key={def.key} def={def} onAdd={onAdd} />
          ))}
          {expanded && more.map((def) => (
            <IngredientItem key={def.key} def={def} onAdd={onAdd} />
          ))}
        </div>
      )}

      {!expanded && more.length > 0 && (
        <button type="button" className="more-toggle" onClick={() => setExpanded(true)}>
          More…
        </button>
      )}
    </div>
  );
}
