import React, { useCallback, useRef, useState } from 'react';
import { PlannerProvider, usePlanner } from './state/plannerState.jsx';
import TopNav from './components/layout/TopNav.jsx';
import CalendarView from './components/calendar/CalendarView.jsx';
import ResizeHandle from './components/basket/ResizeHandle.jsx';
import { useBasketResize } from './components/basket/useBasketResize.js';
import Basket from './components/basket/Basket.jsx';
import TaskDetailDrawer from './components/task/TaskDetailDrawer.jsx';

function PlannerApp() {
  const { state } = usePlanner();
  const calendarRef = useRef(null);
  const plannerMainRef = useRef(null);
  const [rangeLabel, setRangeLabel] = useState('');

  const { height: basketHeight, isDragging, handleProps } = useBasketResize(plannerMainRef);

  const handleToday = useCallback(() => calendarRef.current?.scrollToToday(true), []);
  const handlePrev = useCallback(() => calendarRef.current?.scrollByDays(-7), []);
  const handleNext = useCallback(() => calendarRef.current?.scrollByDays(7), []);

  return (
    <div className="app-shell">
      <TopNav rangeLabel={rangeLabel} onToday={handleToday} onPrev={handlePrev} onNext={handleNext} />
      <div className="app-body">
        <div className="planner-main" ref={plannerMainRef}>
          <CalendarView ref={calendarRef} onRangeLabelChange={setRangeLabel} />
          <ResizeHandle handleProps={handleProps} isDragging={isDragging} />
          <Basket height={basketHeight} />
        </div>
        <div className={`drawer-slot${state.drawerOpen ? ' is-open' : ''}`}>
          {state.drawerOpen && <TaskDetailDrawer />}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <PlannerProvider>
      <PlannerApp />
    </PlannerProvider>
  );
}
