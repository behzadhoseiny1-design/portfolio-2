// Shared motion values; adjust duration, travel distance, and easing here to tune the site's pace.

export const motionConfig = {
  duration: {
    fast: 0.24,
    standard: 0.58,
    slow: 0.82,
  },
  distance: {
    reveal: 20,
  },
  ease: [0.22, 1, 0.36, 1] as const,
  entranceEase: [0.16, 1, 0.3, 1] as const,
};
