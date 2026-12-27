import {interpolate, Easing} from 'remotion';

export const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

export const smooth = (v: number) =>
  Easing.inOut(Easing.cubic)(clamp(v, 0, 1));

export const fade = (
  frame: number,
  start: number,
  end: number,
) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });

export const drift = (
  frame: number,
  duration: number,
  from: number,
  to: number,
) =>
  interpolate(frame, [0, duration], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.quad),
  });
