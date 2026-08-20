// Ingredients are the user-facing metaphor for optional task attributes.
// Internally each one maps to a plain, constraint-shaped field (duration,
// deadline, preferredTime, ...) so a future scheduling/constraint engine can
// read `task.ingredients` directly -- but nothing in the UI ever says
// "constraint". Keep this file purely declarative: definitions only, no
// rendering. Rendering lives in IngredientItem / TaskField.

export const INGREDIENT_TIERS = {
  DEFAULT: 'default',
  MORE: 'more',
};

export const INGREDIENT_TYPES = {
  DURATION: 'duration',
  DATETIME: 'datetime',
  SELECT: 'select',
  TEXT: 'text',
  TEXTAREA: 'textarea',
  TOGGLE: 'toggle',
  CHECKLIST: 'checklist',
};

const DURATION_OPTIONS = [0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4];

export const INGREDIENTS = [
  {
    key: 'duration',
    label: 'Duration',
    tier: INGREDIENT_TIERS.DEFAULT,
    type: INGREDIENT_TYPES.DURATION,
    options: DURATION_OPTIONS,
    defaultValue: 1,
  },
  {
    key: 'deadline',
    label: 'Deadline',
    tier: INGREDIENT_TIERS.DEFAULT,
    type: INGREDIENT_TYPES.DATETIME,
    defaultValue: '',
  },
  {
    key: 'preferredTime',
    label: 'Preferred Time',
    tier: INGREDIENT_TIERS.DEFAULT,
    type: INGREDIENT_TYPES.SELECT,
    options: ['Morning', 'Afternoon', 'Evening', 'Night'],
    defaultValue: 'Afternoon',
  },
  {
    key: 'earliestStart',
    label: 'Earliest Start',
    tier: INGREDIENT_TIERS.MORE,
    type: INGREDIENT_TYPES.DATETIME,
    defaultValue: '',
  },
  {
    key: 'beforeAfter',
    label: 'Before / After',
    tier: INGREDIENT_TIERS.MORE,
    type: INGREDIENT_TYPES.TEXT,
    placeholder: 'e.g. before Lunch',
    defaultValue: '',
  },
  {
    key: 'repeat',
    label: 'Repeat',
    tier: INGREDIENT_TIERS.MORE,
    type: INGREDIENT_TYPES.SELECT,
    options: ['Daily', 'Weekdays', 'Weekly'],
    defaultValue: 'Weekly',
  },
  {
    key: 'priority',
    label: 'Priority',
    tier: INGREDIENT_TIERS.MORE,
    type: INGREDIENT_TYPES.SELECT,
    options: ['Low', 'Medium', 'High'],
    defaultValue: 'Medium',
  },
  {
    key: 'allowOverlap',
    label: 'Allow Overlap',
    tier: INGREDIENT_TIERS.MORE,
    type: INGREDIENT_TYPES.TOGGLE,
    defaultValue: true,
  },
  {
    key: 'notes',
    label: 'Notes',
    tier: INGREDIENT_TIERS.MORE,
    type: INGREDIENT_TYPES.TEXTAREA,
    placeholder: 'Anything else worth remembering…',
    defaultValue: '',
  },
  {
    key: 'checklist',
    label: 'Checklist',
    tier: INGREDIENT_TIERS.MORE,
    type: INGREDIENT_TYPES.CHECKLIST,
    defaultValue: [],
  },
  {
    key: 'location',
    label: 'Location',
    tier: INGREDIENT_TIERS.MORE,
    type: INGREDIENT_TYPES.TEXT,
    placeholder: 'e.g. Library',
    defaultValue: '',
  },
  {
    key: 'lockFlexibility',
    label: 'Lock / Flexibility',
    tier: INGREDIENT_TIERS.MORE,
    type: INGREDIENT_TYPES.SELECT,
    options: ['Flexible', 'Fixed'],
    defaultValue: 'Flexible',
  },
];

export const INGREDIENT_MAP = Object.fromEntries(INGREDIENTS.map((i) => [i.key, i]));

export function getIngredient(key) {
  return INGREDIENT_MAP[key];
}

export function defaultTierIngredients() {
  return INGREDIENTS.filter((i) => i.tier === INGREDIENT_TIERS.DEFAULT);
}

export function moreTierIngredients() {
  return INGREDIENTS.filter((i) => i.tier === INGREDIENT_TIERS.MORE);
}

// Human-readable summary of a value, for the compact Task Detail rows.
export function formatIngredientValue(def, value) {
  if (value === undefined || value === null || value === '') return '';
  switch (def.type) {
    case INGREDIENT_TYPES.DURATION: {
      const h = Number(value);
      if (!h) return '';
      if (h < 1) return `${Math.round(h * 60)} min`;
      return Number.isInteger(h) ? `${h} hr` : `${h.toFixed(1)} hr`;
    }
    case INGREDIENT_TYPES.DATETIME: {
      try {
        const d = new Date(value);
        if (Number.isNaN(d.getTime())) return String(value);
        const opts = { weekday: 'short', hour: 'numeric', minute: '2-digit' };
        return d.toLocaleString(undefined, opts);
      } catch {
        return String(value);
      }
    }
    case INGREDIENT_TYPES.TOGGLE:
      return value ? 'On' : 'Off';
    case INGREDIENT_TYPES.CHECKLIST:
      return Array.isArray(value) && value.length ? `${value.length} item${value.length > 1 ? 's' : ''}` : '';
    default:
      return String(value);
  }
}
