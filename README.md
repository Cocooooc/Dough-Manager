# Dough Planner — V0.5

A React + Vite prototype of Dough Planner's interaction model: a continuous,
horizontally-scrollable calendar, Dough-based task creation, and a
progressive-disclosure Task Detail / Ingredients experience. No backend, no
persistence, no scheduling logic yet -- see "Out of scope" below.

## Running it

```bash
npm install
npm run dev            # local dev server
npm run build           # production build -> dist/
npm run preview         # serve the production build locally
npm run build:preview-bundle   # single self-contained HTML file -> dist-preview/index.html
```

`build:preview-bundle` exists purely so this prototype can be shared/opened
as one file (e.g. for a quick look without a server). It has no bearing on
the project's actual structure -- the real app is the multi-file build.

## Project structure

```text
src/
  components/
    layout/
      TopNav.jsx              minimal nav: Today / prev / next / range label

    calendar/
      calendarConfig.js       shared geometry constants (single source of truth)
      CalendarView.jsx        owns dual-axis scroll, current-time calc, drag-to-create
      DateStrip.jsx           the horizontally-scrollable date header
      DateHeaderCell.jsx      one date cell in the strip
      TimeAxis.jsx            the vertical hour labels (pinned left)
      GridLines.jsx           hour lines + day separators (faded near the Basket)
      CurrentTimeIndicator.jsx  the "now" line
      DayColumn.jsx           one date's column: tasks, drop target, draft ghost

    basket/
      Basket.jsx               the freeform workspace
      DoughSource.jsx          draggable "new Dough" placeholder
      TrashZone.jsx            visual only for now
      ResizeHandle.jsx         the calendar/Basket divider
      useBasketResize.js       drag-to-resize hook

    task/
      Dough.jsx                a scheduled task block on the calendar
      NewTaskNamePrompt.jsx    inline "name this Dough" popover
      TaskDetailDrawer.jsx     right-side contextual panel (detail + ingredients)
      TaskField.jsx            one active ingredient's editable row

    ingredients/
      ingredientDefinitions.js schema-shaped definitions (Duration, Deadline, ...)
      IngredientsTray.jsx      "what can still be added" (default + More...)
      IngredientItem.jsx       one addable ingredient chip (click or drag)

  data/
    mockTasks.js               seed data for local/mock state

  state/
    plannerState.jsx           Context + reducer: tasks, selection, drawer/tray state

  utils/
    date.js                    date math + formatting
    time.js                    time-of-day math, time<->pixel conversion
    layout.js                  shared "anchor a scroll position" math
    id.js                      id generator

  styles/                      one CSS file per area (variables, calendar, basket, ...)
```

## Notable design decisions (for whoever picks this up next)

- **State** is a single `useReducer` store (`state/plannerState.jsx`), chosen
  over prop-drilling because several unrelated components (calendar, drawer,
  ingredients tray) all need to read/mutate the same task data. It's a plain
  reducer on purpose -- swapping in a real backend later means replacing the
  reducer's insides, not the components that call `usePlanner()`.
- **Ingredients are schema-shaped but user-facing-soft.** `ingredientDefinitions.js`
  is declarative and constraint-shaped (each entry could map directly onto a
  future scheduling constraint), but nothing in the UI ever uses that word --
  see section 7 of the V0.5 brief.
- **Scroll math has one source of truth.** `timeToY()` (time.js) and the date
  index arithmetic in `CalendarView.jsx` are each used by both the
  current-time/today indicators and the "scroll to now/today" logic, so they
  can't silently drift apart. `utils/layout.js`'s `computeAnchoredScrollOffset`
  is the shared formula behind both the vertical and horizontal auto-scroll.
- **The grid fade near the Basket** (hour lines + day separators dissolving
  into the Basket) is applied as a CSS mask on a dedicated `GridLines` layer,
  recomputed on scroll/resize via `requestAnimationFrame` -- task blocks live
  in a separate, unmasked layer so they're never faded.
- **Manual scroll is never overridden.** `scrollToToday()` only runs on
  mount and on an explicit "Today" click. Resizing the Basket, opening the
  drawer, or resizing the window never touch scroll position directly.

## Out of scope for V0.5 (by design)

AI scheduling/parsing, constraint solving, recurrence engine, overlap
resolution, authentication, cloud persistence/sync, notifications,
collaboration, drag-to-move/resize of *existing* tasks, and a production
data layer. The folder structure above is meant to make adding each of
these later a matter of extending one area (e.g. a `scheduling/` module, a
`data/` layer swap) rather than a rewrite.
