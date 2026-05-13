export const lerp = (a, b, t) => a + (b - a) * t;

export const sigmoid = (x) => 1 / (1 + Math.exp(-x));

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

export const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const randomFloat = (min, max) => Math.random() * (max - min) + min;