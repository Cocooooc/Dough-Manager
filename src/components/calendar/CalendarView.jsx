import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import DateStrip from './DateStrip.jsx';
import TimeAxis from './TimeAxis.jsx';
import GridLines from './GridLines.jsx';
import CurrentTimeIndicator from './CurrentTimeIndicator.jsx';
import DayColumn from './DayColumn.jsx';
import {
  START_HOUR,
  END_HOUR,
  HOUR_HEIGHT,
  TOTAL_HOURS,
  TOP_PADDING,
  AXIS_WIDTH,
  DAY_COL_WIDTH,
  INITIAL_TIME_FRACTION,
  TODAY_DATE_FRACTION,
  FADE_DISTANCE,
  RANGE_DAYS_BEFORE,
  RANGE_DAYS_AFTER,
} from './calendarConfig.js';
import { generateDateRange, sameDay, startOfDay, toISODate, formatDateRangeLabel } from '../../utils/date.js';
import { hoursNow, timeToY } from '../../utils/time.js';
import { computeAnchoredScrollOffset } from '../../utils/layout.js';
import { usePlanner, useTasksByDate } from '../../state/plannerState.jsx';

const GEOM = { startHour: START_HOUR, hourHeight: HOUR_HEIGHT };
const NOW_REFRESH_MS = 30_000;

// Owns the calendar's dual-axis scrolling (dates horizontally, time
// vertically), the current-time indicator, the grid fade near the Basket,
// and drag-to-create. Exposes scrollToToday()/scrollByDays() so TopNav's
// buttons can drive it without either side needing to know the other's
// internals.
const CalendarView = forwardRef(function CalendarView({ onRangeLabelChange }, ref) {
  const { state, actions } = usePlanner();
  const tasksByDate = useTasksByDate();

  const todayRef = useRef(startOfDay(new Date()));
  const dates = useMemo(
    () => generateDateRange(todayRef.current, RANGE_DAYS_BEFORE, RANGE_DAYS_AFTER),
    [],
  );

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), NOW_REFRESH_MS);
    return () => clearInterval(id);
  }, []);
  const nowHours = hoursNow(now);
  const todayIndex = useMemo(
    () => dates.findIndex((d) => sameDay(d, todayRef.current)),
    [dates],
  );

  const scrollRef = useRef(null);
  const headerRowRef = useRef(null);
  const gridLinesRef = useRef(null);
  const frameRef = useRef(null);

  const updateGridMask = useCallback(() => {
    const scrollEl = scrollRef.current;
    const gridEl = gridLinesRef.current;
    if (!scrollEl || !gridEl) return;
    const headerH = headerRowRef.current?.getBoundingClientRect().height || 0;
    const viewportH = scrollEl.clientHeight;
    const bottomLocalY = scrollEl.scrollTop + viewportH - headerH - TOP_PADDING;
    const fadeEnd = Math.max(1, bottomLocalY);
    const fadeStart = Math.max(0, fadeEnd - FADE_DISTANCE);
    const css = `linear-gradient(to bottom, black 0px, black ${fadeStart}px, transparent ${fadeEnd}px)`;
    gridEl.style.maskImage = css;
    gridEl.style.webkitMaskImage = css;
  }, []);

  const updateVisibleRangeLabel = useCallback(() => {
    const scrollEl = scrollRef.current;
    if (!scrollEl || !onRangeLabelChange) return;
    // The pinned axis only eats into the *right*-edge calculation (it sits
    // on top of whatever document content would otherwise show at the
    // viewport's left edge) -- the first visible day is just scrollLeft /
    // DAY_COL_WIDTH, no axis adjustment needed there.
    const startIdx = Math.max(0, Math.min(dates.length - 1, Math.floor(scrollEl.scrollLeft / DAY_COL_WIDTH)));
    const endIdx = Math.max(
      0,
      Math.min(
        dates.length - 1,
        Math.floor((scrollEl.scrollLeft + scrollEl.clientWidth - AXIS_WIDTH) / DAY_COL_WIDTH),
      ),
    );
    onRangeLabelChange(formatDateRangeLabel(dates[startIdx], dates[endIdx]));
  }, [dates, onRangeLabelChange]);

  const scheduleFrameUpdate = useCallback(() => {
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      updateGridMask();
      updateVisibleRangeLabel();
    });
  }, [updateGridMask, updateVisibleRangeLabel]);

  // Positions the viewport so "now" sits ~30% down the visible calendar and
  // "today" sits near the left third of the visible dates, using the same
  // coordinate math as the current-time indicator / date columns. Only ever
  // called on mount and on an explicit "Today" click -- never from resize,
  // scroll, or the Basket resize -- so a manually-scrolled position is
  // always respected afterward.
  const scrollToToday = useCallback(
    (animate) => {
      const scrollEl = scrollRef.current;
      if (!scrollEl) return;
      const headerH = headerRowRef.current?.getBoundingClientRect().height || 0;
      const nowH = hoursNow(new Date());

      const top = computeAnchoredScrollOffset({
        targetLocalPos: timeToY(nowH, GEOM),
        leadingOffset: TOP_PADDING,
        pinnedExtent: headerH,
        viewportExtent: scrollEl.clientHeight,
        fraction: INITIAL_TIME_FRACTION,
        maxScroll: scrollEl.scrollHeight - scrollEl.clientHeight,
      });

      // Note: unlike the vertical case, no extra "leading" gap exists
      // between the pinned axis and the first day column, so leadingOffset
      // is 0 here -- AXIS_WIDTH only participates as the pinned extent.
      const left = computeAnchoredScrollOffset({
        targetLocalPos: Math.max(0, todayIndex) * DAY_COL_WIDTH,
        leadingOffset: 0,
        pinnedExtent: AXIS_WIDTH,
        viewportExtent: scrollEl.clientWidth,
        fraction: TODAY_DATE_FRACTION,
        maxScroll: scrollEl.scrollWidth - scrollEl.clientWidth,
      });

      scrollEl.scrollTo({ top, left, behavior: animate ? 'smooth' : 'auto' });
    },
    [todayIndex],
  );

  const scrollByDays = useCallback((days) => {
    scrollRef.current?.scrollBy({ left: days * DAY_COL_WIDTH, behavior: 'smooth' });
  }, []);

  useImperativeHandle(ref, () => ({ scrollToToday, scrollByDays }), [scrollToToday, scrollByDays]);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      scrollToToday(false);
      updateGridMask();
      updateVisibleRangeLabel();
    });
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    window.addEventListener('resize', scheduleFrameUpdate);
    return () => window.removeEventListener('resize', scheduleFrameUpdate);
  }, [scheduleFrameUpdate]);

  // The calendar's own viewport also changes size without a window resize
  // event -- opening the Task Detail drawer narrows it, dragging the Basket
  // divider shortens it. A ResizeObserver catches both so the grid fade and
  // visible-range label stay correct without ever touching scroll position.
  useEffect(() => {
    const el = scrollRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => scheduleFrameUpdate());
    observer.observe(el);
    return () => observer.disconnect();
  }, [scheduleFrameUpdate]);

  const todayISO = toISODate(todayRef.current);

  // Opening the drawer narrows the calendar viewport. Nudge (never
  // recenter) the selected task's column back into view if the new,
  // narrower viewport would otherwise hide it -- horizontal scroll position
  // is left untouched when the selection is already visible.
  const selectedTaskDate = state.selectedTaskId ? state.tasks[state.selectedTaskId]?.date : null;
  useEffect(() => {
    if (!selectedTaskDate) return undefined;
    const idx = dates.findIndex((d) => toISODate(d) === selectedTaskDate);
    if (idx < 0) return undefined;
    // Wait for the drawer's width transition (see drawer.css) to finish
    // before measuring the now-narrower viewport.
    const timer = setTimeout(() => {
      const scrollEl = scrollRef.current;
      if (!scrollEl) return;
      const colLeft = AXIS_WIDTH + idx * DAY_COL_WIDTH;
      const colRight = colLeft + DAY_COL_WIDTH;
      const viewLeft = scrollEl.scrollLeft + AXIS_WIDTH;
      const viewRight = scrollEl.scrollLeft + scrollEl.clientWidth;
      if (colLeft < viewLeft) {
        scrollEl.scrollTo({ left: Math.max(0, colLeft - AXIS_WIDTH - 8), behavior: 'smooth' });
      } else if (colRight > viewRight) {
        scrollEl.scrollTo({ left: colRight - scrollEl.clientWidth + 8, behavior: 'smooth' });
      }
    }, 240);
    return () => clearTimeout(timer);
  }, [selectedTaskDate, dates]);

  return (
    <div className="calendar-wrap">
      <div className="calendar-scroll" ref={scrollRef} onScroll={scheduleFrameUpdate}>
        <div className="calendar-inner" style={{ '--day-col-width': `${DAY_COL_WIDTH}px` }}>
          <DateStrip ref={headerRowRef} dates={dates} today={todayRef.current} />
          <div className="timeline">
            <TimeAxis nowY={timeToY(nowHours, GEOM)} showNow />
            <div className="days-area">
              <GridLines ref={gridLinesRef} numDays={dates.length} />
              {dates.map((d) => {
                const dateISO = toISODate(d);
                return (
                  <DayColumn
                    key={dateISO}
                    dateISO={dateISO}
                    isPastDay={d < todayRef.current}
                    isToday={dateISO === todayISO}
                    nowHours={nowHours}
                    tasks={tasksByDate[dateISO] || []}
                    selectedTaskId={state.selectedTaskId}
                    draftTask={state.draftTask}
                    onSelectTask={actions.selectTask}
                    onDeselect={actions.closeDrawer}
                    onCreateDraft={actions.createDraftTask}
                    onConfirmDraft={actions.confirmDraftTask}
                    onCancelDraft={actions.cancelDraftTask}
                  />
                );
              })}
              <CurrentTimeIndicator top={timeToY(nowHours, GEOM)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

export default CalendarView;
