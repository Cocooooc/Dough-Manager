import React from 'react';

// Nearly-invisible divider between the calendar and the Basket. See
// useBasketResize for the drag math and basket.css for the (deliberately
// subtle) hover affordance.
export default function ResizeHandle({ handleProps, isDragging }) {
  return (
    <div
      className={`resize-handle${isDragging ? ' is-dragging' : ''}`}
      aria-hidden="true"
      {...handleProps}
    />
  );
}
