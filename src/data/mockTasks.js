import { addDays, toISODate } from '../utils/date.js';
import { uid } from '../utils/id.js';

// Seed data for the local/mock planner state. Two of these already have
// ingredients attached and `onboarded: true`, so opening them demonstrates
// the "later opens show Task Detail only" behavior immediately, without
// requiring the user to create a task first.
export function createMockTasks() {
  const today = new Date();

  const specs = [
    {
      offsetDays: 0,
      start: 10,
      title: 'Study',
      color: 'dough',
      ingredients: { duration: 1.5, preferredTime: 'Morning' },
    },
    {
      offsetDays: 2,
      start: 13,
      title: 'Meeting',
      color: 'dough',
      ingredients: { duration: 1 },
    },
    {
      offsetDays: 4,
      start: 9,
      title: 'Read',
      color: 'sage',
      ingredients: {},
    },
    {
      offsetDays: 1,
      start: 16,
      title: 'Write Essay',
      color: 'dough',
      ingredients: { duration: 1, preferredTime: 'Afternoon' },
    },
  ];

  const tasks = {};
  for (const spec of specs) {
    const id = uid('task');
    const duration = spec.ingredients.duration || 1;
    tasks[id] = {
      id,
      title: spec.title,
      date: toISODate(addDays(today, spec.offsetDays)),
      start: spec.start,
      durationHours: duration,
      color: spec.color,
      onboarded: true,
      ingredients: spec.ingredients,
    };
  }
  return tasks;
}
