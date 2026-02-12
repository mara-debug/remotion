import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARKER, JUPITER_DARK, JUPITER_BLUE } from '../lib/constants';

// Demo 5: Perps Trading — Animated candlestick chart with leverage badge
export const Demo5_PerpsTrading: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Generate candlestick data
  const candles = Array.from({ length: 30 }, (_, i) => {
    const seed = Math.sin(i * 7.3 + 42) * 10000;
    const base = 140 + Math.sin(i * 0.3) * 40 + (i / 30) * 60;
    const open = base + (seed % 20) - 10;
    const close = base + ((seed * 1.3) % 30) - 15;
    const high = Math.max(open, close) + Math.abs(seed % 15);
    const low = Math.min(open, close) - Math.abs((seed * 0.7) % 15);
    const isGreen = close > open;
    return { open, close, high, low, isGreen };
  });

  const chartReveal = interpolate(frame, [20, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const leverageBadge = spring({ frame: frame - 90, fps, config: { damping: 8 } });
  const pnlReveal = interpolate(frame, [120, 150], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Price line animation
  const priceLine = interpolate(frame, [80, 180], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(0,209,140,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,209,140,0.02) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: 80,
          opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 20, color: JUPITER_GREEN, fontFamily: 'Arial, sans-serif', letterSpacing: 4 }}>
          JUPITER PERPS
        </div>
        <div style={{ fontSize: 52, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif', marginTop: 8 }}>
          Trade with up to 250x Leverage
        </div>
      </div>

      {/* Chart area */}
      <svg
        style={{ position: 'absolute', left: 80, top: 200 }}
        width="1200"
        height="500"
        viewBox="0 0 1200 500"
      >
        {/* Candles */}
        {candles.map((c, i) => {
          const x = 20 + i * 38;
          const candleOpacity = interpolate(chartReveal, [i / 30 - 0.05, i / 30 + 0.05], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const color = c.isGreen ? JUPITER_GREEN : '#FF4444';
          const bodyTop = Math.min(c.open, c.close);
          const bodyBottom = Math.max(c.open, c.close);
          const bodyHeight = Math.max(bodyBottom - bodyTop, 2);

          return (
            <g key={i} opacity={candleOpacity}>
              {/* Wick */}
              <line
                x1={x + 8}
                y1={500 - c.high}
                x2={x + 8}
                y2={500 - c.low}
                stroke={color}
                strokeWidth={1.5}
              />
              {/* Body */}
              <rect
                x={x}
                y={500 - bodyBottom}
                width={16}
                height={bodyHeight}
                fill={color}
                rx={2}
              />
            </g>
          );
        })}

        {/* Animated price line */}
        <line
          x1={0}
          y1={500 - 230}
          x2={1200 * priceLine}
          y2={500 - 230}
          stroke={JUPITER_BLUE}
          strokeWidth={1}
          strokeDasharray="6 3"
          opacity={0.5}
        />
      </svg>

      {/* Leverage badge */}
      <div
        style={{
          position: 'absolute',
          right: 200,
          top: 320,
          transform: `scale(${leverageBadge})`,
          opacity: leverageBadge,
        }}
      >
        <div
          style={{
            background: `linear-gradient(135deg, ${JUPITER_GREEN}, ${JUPITER_BLUE})`,
            borderRadius: 20,
            padding: '24px 48px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 64, fontWeight: 900, color: '#FFF', fontFamily: 'Arial Black, sans-serif' }}>
            250x
          </div>
          <div style={{ fontSize: 16, color: '#FFFFFF90', fontFamily: 'Arial, sans-serif', letterSpacing: 3 }}>
            MAX LEVERAGE
          </div>
        </div>
      </div>

      {/* PnL Display */}
      <div
        style={{
          position: 'absolute',
          right: 200,
          top: 480,
          opacity: pnlReveal,
          textAlign: 'center',
        }}
      >
        <div style={{ fontSize: 18, color: '#FFFFFF40', fontFamily: 'Arial, sans-serif', letterSpacing: 2 }}>
          UNREALIZED PNL
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            color: JUPITER_GREEN,
            fontFamily: 'Arial Black, sans-serif',
            marginTop: 8,
            textShadow: `0 0 30px ${JUPITER_GREEN}40`,
          }}
        >
          +{interpolate(frame, [120, 180], [0, 12847], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }).toFixed(0)} USDC
        </div>
      </div>

      {/* Pairs */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          left: 80,
          display: 'flex',
          gap: 24,
          opacity: interpolate(frame, [140, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        {['SOL-PERP', 'BTC-PERP', 'ETH-PERP'].map((pair, i) => (
          <div
            key={i}
            style={{
              padding: '10px 24px',
              borderRadius: 10,
              border: `1px solid ${JUPITER_GREEN}30`,
              background: `${JUPITER_DARK}80`,
              fontSize: 14,
              color: '#FFFFFF80',
              fontFamily: 'Arial, sans-serif',
              letterSpacing: 2,
            }}
          >
            {pair}
          </div>
        ))}
      </div>

      {/* Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          right: 80,
          opacity: interpolate(frame, [180, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          fontSize: 16,
          color: '#FFFFFF40',
          fontFamily: 'Arial, sans-serif',
          letterSpacing: 4,
        }}
      >
        jup.ag
      </div>
    </AbsoluteFill>
  );
};
