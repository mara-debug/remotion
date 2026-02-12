import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export function useFadeIn(delay = 0, duration = 20) {
  const frame = useCurrentFrame();
  return interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

export function useSlideIn(
  direction: 'left' | 'right' | 'up' | 'down' = 'up',
  delay = 0,
  distance = 80
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: { damping: 12 } });
  const axes = { left: [-distance, 0], right: [distance, 0], up: [0, -distance], down: [0, distance] };
  const [dx, dy] = axes[direction];
  return {
    x: interpolate(progress, [0, 1], [dx, 0]),
    y: interpolate(progress, [0, 1], [dy, 0]),
    opacity: progress,
  };
}

export function useScale(delay = 0) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = spring({ frame: frame - delay, fps, config: { damping: 10, mass: 0.5 } });
  return { scale: interpolate(progress, [0, 1], [0.3, 1]), opacity: progress };
}

export function usePulse(speed = 0.05) {
  const frame = useCurrentFrame();
  return 1 + Math.sin(frame * speed) * 0.05;
}

export function useTypewriter(text: string, delay = 0, charsPerFrame = 0.5) {
  const frame = useCurrentFrame();
  const chars = Math.floor(Math.max(0, (frame - delay) * charsPerFrame));
  return text.slice(0, Math.min(chars, text.length));
}

export function useCounter(target: number, delay = 0, duration = 60) {
  const frame = useCurrentFrame();
  const progress = interpolate(frame - delay, [0, duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return Math.floor(progress * target);
}

export function useRotate(speed = 1) {
  const frame = useCurrentFrame();
  return frame * speed;
}
