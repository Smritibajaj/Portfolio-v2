export const easeOut = [0.22, 1, 0.36, 1] as const;
export const easeInOut = [0.45, 0, 0.2, 1] as const;

export const duration = {
  fast: 0.18,
  base: 0.42,
  slow: 0.68,
} as const;

export const springSoft = {
  type: "spring" as const,
  stiffness: 280,
  damping: 30,
  mass: 0.85,
};

export const springTilt = {
  stiffness: 160,
  damping: 22,
  mass: 0.7,
};

export const revealViewport = {
  once: true,
  amount: 0.18,
  margin: "0px 0px -12% 0px",
} as const;

export const heroIntro = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
};
