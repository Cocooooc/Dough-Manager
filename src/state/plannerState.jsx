import React, { createContext, useCallback, useContext, useMemo, useReducer } from 'react';
import { toISODate } from '../utils/date.js';
import { uid } from '../utils/id.js';
import { createMockTasks } from '../data/mockTasks.js';

// ---------------------------------------------------------------------------
// Lightweight local/mock state for V0.5. No persistence, no backend --
// this is intentionally a plain useReducer store so it's easy to swap for a
// real data layer (server sync, persistence, auth-scoped state) later
// without touching the components that consume it.
// ---------------------------------------------------------------------------

const PlannerContext = createContext(null);

function initialState() {
  return {
    tasks: createMockTasks(),
    selectedTaskId: null,
    drawerOpen: false,
    ingredientsTrayOpen: false,
    draftTask: null, // { id, date, start } while naming a freshly-dropped Dough
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'CREATE_DRAFT_TASK': {
      return {
        ...state,
        draftTask: { id: uid('draft'), date: action.date, start: action.start },
        selectedTaskId: null,
        drawerOpen: false,
        ingredientsTrayOpen: false,
      };
    }
    case 'CANCEL_DRAFT_TASK': {
      return { ...state, draftTask: null };
    }
    case 'CONFIRM_DRAFT_TASK': {
      const name = action.name.trim();
      if (!name || !state.draftTask) return { ...state, draftTask: null };
      const id = uid('task');
      const task = {
        id,
        title: name,
        date: state.draftTask.date,
        start: state.draftTask.start,
        durationHours: 1,
        color: 'dough',
        onboarded: true, // this creation *is* the onboarding moment
        ingredients: {},
      };
      return {
        ...state,
        tasks: { ...state.tasks, [id]: task },
        draftTask: null,
        selectedTaskId: id,
        drawerOpen: true,
        ingredientsTrayOpen: true, // first-creation: teach the Ingredients model
      };
    }
    case 'SELECT_TASK': {
      return {
        ...state,
        selectedTaskId: action.id,
        drawerOpen: true,
        ingredientsTrayOpen: false, // later opens: detail only, per progressive disclosure
      };
    }
    case 'CLOSE_DRAWER': {
      return { ...state, drawerOpen: false, selectedTaskId: null, ingredientsTrayOpen: false };
    }
    case 'OPEN_INGREDIENTS_TRAY':
      return { ...state, ingredientsTrayOpen: true };
    case 'CLOSE_INGREDIENTS_TRAY':
      return { ...state, ingredientsTrayOpen: false };
    case 'UPDATE_TITLE': {
      const task = state.tasks[action.taskId];
      if (!task) return state;
      const title = action.title.trim();
      if (!title) return state; // task name is the one required field -- never blank it out
      return { ...state, tasks: { ...state.tasks, [task.id]: { ...task, title } } };
    }
    case 'ADD_INGREDIENT':
    case 'UPDATE_INGREDIENT': {
      const task = state.tasks[action.taskId];
      if (!task) return state;
      const nextIngredients = { ...task.ingredients, [action.key]: action.value };
      const nextTask = { ...task, ingredients: nextIngredients };
      // Keep the calendar block's rendered height in sync when Duration is set.
      if (action.key === 'duration' && typeof action.value === 'number' && action.value > 0) {
        nextTask.durationHours = action.value;
      }
      return { ...state, tasks: { ...state.tasks, [task.id]: nextTask } };
    }
    case 'REMOVE_INGREDIENT': {
      const task = state.tasks[action.taskId];
      if (!task) return state;
      const nextIngredients = { ...task.ingredients };
      delete nextIngredients[action.key];
      const nextTask = { ...task, ingredients: nextIngredients };
      // Duration doubles as calendar layout -- once it's no longer an
      // explicit ingredient, fall back to the default block height.
      if (action.key === 'duration') nextTask.durationHours = 1;
      return { ...state, tasks: { ...state.tasks, [task.id]: nextTask } };
    }
    default:
      return state;
  }
}

export function PlannerProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, undefined, initialState);

  const actions = useMemo(
    () => ({
      createDraftTask: (date, start) => dispatch({ type: 'CREATE_DRAFT_TASK', date, start }),
      cancelDraftTask: () => dispatch({ type: 'CANCEL_DRAFT_TASK' }),
      confirmDraftTask: (name) => dispatch({ type: 'CONFIRM_DRAFT_TASK', name }),
      selectTask: (id) => dispatch({ type: 'SELECT_TASK', id }),
      closeDrawer: () => dispatch({ type: 'CLOSE_DRAWER' }),
      openIngredientsTray: () => dispatch({ type: 'OPEN_INGREDIENTS_TRAY' }),
      closeIngredientsTray: () => dispatch({ type: 'CLOSE_INGREDIENTS_TRAY' }),
      updateTitle: (taskId, title) => dispatch({ type: 'UPDATE_TITLE', taskId, title }),
      addIngredient: (taskId, key, value) => dispatch({ type: 'ADD_INGREDIENT', taskId, key, value }),
      updateIngredient: (taskId, key, value) => dispatch({ type: 'UPDATE_INGREDIENT', taskId, key, value }),
      removeIngredient: (taskId, key) => dispatch({ type: 'REMOVE_INGREDIENT', taskId, key }),
    }),
    [],
  );

  const value = useMemo(() => ({ state, actions }), [state, actions]);

  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>;
}

export function usePlanner() {
  const ctx = useContext(PlannerContext);
  if (!ctx) throw new Error('usePlanner must be used within a PlannerProvider');
  return ctx;
}

// -- small derived-data selectors -------------------------------------------

export function useTasksByDate() {
  const { state } = usePlanner();
  return useMemo(() => {
    const byDate = {};
    for (const task of Object.values(state.tasks)) {
      (byDate[task.date] ||= []).push(task);
    }
    return byDate;
  }, [state.tasks]);
}

export function useSelectedTask() {
  const { state } = usePlanner();
  return state.selectedTaskId ? state.tasks[state.selectedTaskId] : null;
}

export { toISODate };
