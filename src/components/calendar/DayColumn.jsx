import React, { useState, memo } from 'react';
import Dough from '../task/Dough.jsx';
import NewTaskNamePrompt from '../task/NewTaskNamePrompt.jsx';
import { NEW_DOUGH_DRAG_TYPE } from '../basket/DoughSource.jsx';
import { timeToY, yToTime, snapToQuarterHour, clamp } from '../../utils/time.js';
import { START_HOUR, END_HOUR, HOUR_HEIGHT, TOTAL_HOURS } from './calendarConfig.js';

const GEOM = { startHour: START_HOUR, hourHeight: HOUR_HEIGHT };

// One date's column: the past/today tint, its tasks, and (if applicable)
// the in-progress "naming a new Dough" ghost block. Dropping a new Dough
// here computes a time from the drop's vertical position and hands off to
// the planner via onCreateDraft -- the column itself holds no task state.
function DayColumn({
  dateISO,
  isPastDay,
  isToday,
  nowHours,
  tasks,
  selectedTaskId,
  draftTask,
  onSelectTask,
  onDeselect,
  onCreateDraft,
  onConfirmDraft,
  onCancelDraft,
}) {
  const totalHeight = TOTAL_HOURS * HOUR_HEIGHT;
  const nowTop = isToday ? timeToY(nowHours, GEOM) : 0;
  const isDraftHere = draftTask && draftTask.date === dateISO;
  const [isDragOver, setIsDragOver] = useState(false);

  function handleDragOver(e) {
    if (!e.dataTransfer.types.includes(NEW_DOUGH_DRAG_TYPE)) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
    if (!isDragOver) setIsDragOver(true);
  }

  function handleDragLeave() {
    setIsDragOver(false);
  }

  function handleDrop(e) {
    if (!e.dataTransfer.types.includes(NEW_DOUGH_DRAG_TYPE)) return;
    e.preventDefault();
    setIsDragOver(false);
    const rect = e.currentTarget.getBoundingClientRect();
    const localY = e.clientY - rect.top;
    let hour = yToTime(localY, GEOM);
    hour = snapToQuarterHour(hour);
    hour = clamp(hour, START_HOUR, END_HOUR - 0.25);
    onCreateDraft(dateISO, hour);
  }

  return (
    <div
      className={`day-col${isPastDay ? ' is-past-day' : ''}${isDragOver ? ' is-drag-over' : ''}`}
      style={{ height: totalHeight }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={onDeselect}
    >
      {isToday && nowTop > 0 && (
        <div className="past-overlay" style={{ height: Math.min(nowTop, totalHeight) }} />
      )}

      {tasks.map((task) => {
        const top = timeToY(task.start, GEOM);
        const height = Math.max(task.durationHours * HOUR_HEIGHT, 26);
        const isPastTask = isToday ? task.start + task.durationHours < nowHours : isPastDay;
        return (
          <Dough
            key={task.id}
            task={task}
            top={top}
            height={height}
            isSelected={task.id === selectedTaskId}
            isPast={isPastTask}
            onSelect={onSelectTask}
          />
        );
      })}

      {isDraftHere && (
        <>
          <div
            className="task-block is-draft"
            style={{ top: timeToY(draftTask.start, GEOM), height: Math.max(1 * HOUR_HEIGHT, 26) }}
          />
          <NewTaskNamePrompt
            top={timeToY(draftTask.start, GEOM) + Math.max(1 * HOUR_HEIGHT, 26) + 6}
            onConfirm={onConfirmDraft}
            onCancel={onCancelDraft}
          />
        </>
      )}
    </div>
  );
}

export default memo(DayColumn);
