import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARKER, JUPITER_DARK, JUPITER_BLUE, JUPITER_PURPLE } from '../lib/constants';

// Demo 10: Epic CTA — Final call to action with everything converging
export const Demo10_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Converging lines from edges
  const convergingLines = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * Math.PI * 2;
    const startX = 960 + Math.cos(angle) * 1200;
    const startY = 540 + Math.sin(angle) * 800;
    const progress = interpolate(frame, [10 + i * 3, 60 + i * 3], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const currentX = startX + (960 - startX) * progress;
    const currentY = startY + (540 - startY) * progress;
    return { startX, startY, currentX, currentY, progress };
  });

  const impactFlash = interpolate(frame, [80, 85, 95], [0, 0.3, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const logoScale = spring({ frame: frame - 85, fps, config: { damping: 6, mass: 0.5 } });
  const taglineOpacity = interpolate(frame, [100, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const featuresOpacity = interpolate(frame, [120, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ctaScale = spring({ frame: frame - 150, fps, config: { damping: 10 } });

  // Floating particles after impact
  const particles = Array.from({ length: 30 }, (_, i) => {
    const pFrame = frame - 85;
    if (pFrame < 0) return null;
    const angle = (i / 30) * Math.PI * 2 + i;
    const speed = 2 + (i % 5);
    const x = Math.cos(angle) * pFrame * speed * 0.3;
    const y = Math.sin(angle) * pFrame * speed * 0.3;
    const opacity = interpolate(pFrame, [0, 10, 80, 120], [0, 0.8, 0.4, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const size = 2 + (i % 4);
    return { x, y, opacity, size };
  });

  // Background pulse rings
  const rings = [0, 1, 2].map((i) => {
    const ringFrame = frame - 85 - i * 10;
    const ringSize = interpolate(Math.max(0, ringFrame), [0, 80], [0, 800], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    const ringOpacity = interpolate(Math.max(0, ringFrame), [0, 10, 60, 80], [0, 0.3, 0.05, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return { size: ringSize, opacity: ringOpacity };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Deep space background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, ${JUPITER_DARK} 0%, ${JUPITER_DARKER} 60%, #000000 100%)`,
        }}
      />

      {/* Converging energy lines */}
      <svg style={{ position: 'absolute', inset: 0 }} width="1920" height="1080">
        {convergingLines.map((l, i) => (
          <line
            key={i}
            x1={l.startX}
            y1={l.startY}
            x2={l.currentX}
            y2={l.currentY}
            stroke={i % 3 === 0 ? JUPITER_GREEN : i % 3 === 1 ? JUPITER_BLUE : JUPITER_PURPLE}
            strokeWidth={1.5}
            opacity={l.progress * 0.4}
          />
        ))}
      </svg>

      {/* Impact pulse rings */}
      {rings.map((ring, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `calc(50% - ${ring.size / 2}px)`,
            top: `calc(50% - ${ring.size / 2}px)`,
            width: ring.size,
            height: ring.size,
            borderRadius: '50%',
            border: `2px solid ${JUPITER_GREEN}`,
            opacity: ring.opacity,
          }}
        />
      ))}

      {/* Impact flash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: JUPITER_GREEN,
          opacity: impactFlash,
        }}
      />

      {/* Floating particles */}
      {particles.map((p, i) =>
        p ? (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `calc(50% + ${p.x}px)`,
              top: `calc(50% + ${p.y}px)`,
              width: p.size,
              height: p.size,
              borderRadius: '50%',
              background: i % 2 === 0 ? JUPITER_GREEN : JUPITER_BLUE,
              opacity: p.opacity,
              boxShadow: `0 0 ${p.size * 2}px ${i % 2 === 0 ? JUPITER_GREEN : JUPITER_BLUE}80`,
            }}
          />
        ) : null
      )}

      {/* Central content */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          textAlign: 'center',
          opacity: logoScale,
        }}
      >
        {/* Jupiter name */}
        <div
          style={{
            fontSize: 96,
            fontWeight: 900,
            color: '#FFFFFF',
            fontFamily: 'Arial Black, sans-serif',
            letterSpacing: 12,
            textShadow: `0 0 80px ${JUPITER_GREEN}40`,
          }}
        >
          JUPITER
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '62%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          opacity: taglineOpacity,
        }}
      >
        <div style={{ fontSize: 28, color: JUPITER_GREEN, fontFamily: 'Arial, sans-serif', letterSpacing: 4 }}>
          THE DEFI SUPERAPP ON SOLANA
        </div>
      </div>

      {/* Feature pills */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '72%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 16,
          opacity: featuresOpacity,
        }}
      >
        {['Swap', 'Perps', 'DCA', 'Lend', 'JupUSD', 'Jupnet'].map((f, i) => (
          <div
            key={i}
            style={{
              padding: '10px 24px',
              borderRadius: 30,
              border: `1px solid ${JUPITER_GREEN}30`,
              background: `${JUPITER_GREEN}10`,
              fontSize: 14,
              color: '#FFFFFF80',
              fontFamily: 'Arial, sans-serif',
              letterSpacing: 2,
            }}
          >
            {f}
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: 120,
          transform: `translateX(-50%) scale(${ctaScale})`,
          opacity: ctaScale,
        }}
      >
        <div
          style={{
            padding: '18px 60px',
            borderRadius: 16,
            background: `linear-gradient(135deg, ${JUPITER_GREEN}, ${JUPITER_BLUE})`,
            fontSize: 20,
            fontWeight: 800,
            color: '#FFFFFF',
            fontFamily: 'Arial, sans-serif',
            letterSpacing: 3,
            boxShadow: `0 4px 30px ${JUPITER_GREEN}40`,
          }}
        >
          START TRADING
        </div>
      </div>

      {/* URL */}
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: interpolate(frame, [180, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          fontSize: 18,
          color: '#FFFFFF50',
          fontFamily: 'Arial, sans-serif',
          letterSpacing: 4,
        }}
      >
        jup.ag
      </div>
    </AbsoluteFill>
  );
};
