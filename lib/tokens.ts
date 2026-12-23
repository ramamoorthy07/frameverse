/** Motion tokens shared by Motion (seconds) and GSAP. Mirrors the CSS easing tokens in globals.css. */
export const ease = {
  luxe: [0.22, 1, 0.36, 1] as const,
  cinema: [0.65, 0, 0.35, 1] as const,
};

export const gsapEase = {
  luxe: "expo.out",
  cinema: "power3.inOut",
};

export const duration = {
  fast: 0.35,
  base: 0.7,
  slow: 1.1,
  reveal: 1.4,
};

export const stagger = {
  text: 0.06,
  items: 0.08,
};
