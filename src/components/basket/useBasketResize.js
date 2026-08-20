import { useCallback, useEffect, useRef, useState } from 'react';
import { clamp } from '../../utils/layout.js';
import { BASKET_MIN_HEIGHT, CALENDAR_MIN_HEIGHT, DEFAULT_BASKET_HEIGHT } from '../calendar/calendarConfig.js';

// Drives the vertical divider between the calendar and the Basket.
// `containerRef` should point at the flex column that holds both the
// calendar and the Basket (so its clientHeight already excludes the top
// nav) -- clamping is then just "don't let the Basket eat the calendar's
// minimum, and don't let the calendar eat the Basket's minimum".
export function useBasketResize(containerRef) {
  const [height, setHeight] = useState(DEFAULT_BASKET_HEIGHT);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ y: 0, height: DEFAULT_BASKET_HEIGHT });

  const clampHeight = useCallback(
    (h) => {
      const containerHeight = containerRef.current?.clientHeight ?? 0;
      const max = Math.max(BASKET_MIN_HEIGHT, containerHeight - CALENDAR_MIN_HEIGHT);
      return clamp(h, BASKET_MIN_HEIGHT, max);
    },
    [containerRef],
  );

  const onPointerDown = useCallback(
    (e) => {
      dragStart.current = { y: e.clientY, height };
      setIsDragging(true);
      document.body.classList.add('is-resizing-basket');
      e.currentTarget.setPointerCapture(e.pointerId);
      e.preventDefault();
    },
    [height],
  );

  const onPointerMove = useCallback(
    (e) => {
      if (!isDragging) return;
      const dy = e.clientY - dragStart.current.y; // drag up (negative dy) grows the Basket
      setHeight(clampHeight(dragStart.current.height - dy));
    },
    [isDragging, clampHeight],
  );

  const endDrag = useCallback(() => {
    setIsDragging(false);
    document.body.classList.remove('is-resizing-basket');
  }, []);

  // Re-clamp (never re-center) when the window changes size, so a small
  // window can't leave the calendar or Basket below their minimums.
  useEffect(() => {
    function onResize() {
      setHeight((h) => clampHeight(h));
    }
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [clampHeight]);

  return {
    height,
    isDragging,
    handleProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
    },
  };
}
