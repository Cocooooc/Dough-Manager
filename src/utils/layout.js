// Small, framework-agnostic layout math shared across the calendar's
// vertical (time) and horizontal (date) scrolling, and the resizable
// Basket. Kept dependency-free so it's easy to unit test later.

export function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

// Computes the scroll offset needed so that `targetLocalPos` (a position in
// the scrollable content's own local coordinate space) lands at `fraction`
// of the way across the *usable* viewport -- i.e. the viewport minus a
// pinned leading region (a sticky header for vertical scroll, a sticky time
// axis for horizontal scroll). Used for both "scroll to now" and
// "scroll to today", so the two can't drift apart.
export function computeAnchoredScrollOffset({
  targetLocalPos,
  leadingOffset, // e.g. sticky header height, or content's own leading padding
  pinnedExtent, // e.g. sticky header height (vertical) or axis width (horizontal)
  viewportExtent,
  fraction,
  maxScroll,
}) {
  const raw = leadingOffset + targetLocalPos - fraction * (viewportExtent - pinnedExtent);
  return clamp(raw, 0, Math.max(0, maxScroll));
}
