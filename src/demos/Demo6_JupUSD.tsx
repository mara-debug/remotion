import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARKER, JUPITER_DARK } from '../lib/constants';

// Demo 6: JupUSD Stablecoin Launch — Coin materializing with feature highlights
export const Demo6_JupUSD: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const coinScale = spring({ frame: frame - 15, fps, config: { damping: 8, mass: 0.5 } });
  const coinRotate = interpolate(frame, [15, 60], [0, 360], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shimmer = Math.sin(frame * 0.08) * 0.3 + 0.7;

  const features = [
    { text: 'Dollar-backed stablecoin', delay: 60 },
    { text: 'Built with Ethena', delay: 75 },
    { text: 'Earn while you trade', delay: 90 },
    { text: 'Works inside DCA & Limit Orders', delay: 105 },
    { text: 'Native to Jupiter ecosystem', delay: 120 },
  ];

  // Orbiting dots
  const orbitDots = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2 + frame * 0.02;
    const radius = 180;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.3,
      opacity: 0.3 + Math.sin(angle) * 0.3,
    };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          left: '30%',
          top: '30%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, #FFD93D08, transparent 70%)`,
          transform: `scale(${1 + Math.sin(frame * 0.015) * 0.1})`,
        }}
      />

      {/* Title area */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 18, color: '#FFD93D', fontFamily: 'Arial, sans-serif', letterSpacing: 6 }}>
          INTRODUCING
        </div>
      </div>

      {/* Giant JupUSD coin */}
      <div
        style={{
          position: 'absolute',
          left: 300,
          top: 300,
          transform: `scale(${coinScale})`,
        }}
      >
        {/* Coin body */}
        <div
          style={{
            width: 280,
            height: 280,
            borderRadius: '50%',
            background: `linear-gradient(135deg, #FFD93D, #FFA500, #FFD93D)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            boxShadow: `0 0 80px #FFD93D40, 0 0 160px #FFD93D15, inset 0 -4px 20px rgba(0,0,0,0.3)`,
            border: '3px solid #FFE580',
            position: 'relative',
          }}
        >
          {/* Shimmer overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: `linear-gradient(${coinRotate}deg, transparent 30%, rgba(255,255,255,${shimmer * 0.3}) 50%, transparent 70%)`,
            }}
          />
          <div style={{ fontSize: 28, fontWeight: 900, color: '#5D3A00', fontFamily: 'Arial Black, sans-serif', letterSpacing: 2 }}>
            JupUSD
          </div>
          <div style={{ fontSize: 72, fontWeight: 900, color: '#5D3A00', fontFamily: 'Arial Black, sans-serif', marginTop: -8 }}>
            $
          </div>
        </div>

        {/* Orbiting dots */}
        {orbitDots.map((dot, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 140 + dot.x,
              top: 140 + dot.y,
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: '#FFD93D',
              opacity: dot.opacity,
              boxShadow: '0 0 10px #FFD93D60',
            }}
          />
        ))}
      </div>

      {/* Right side: Title + features */}
      <div
        style={{
          position: 'absolute',
          right: 160,
          top: 250,
          width: 700,
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 900,
            color: '#FFFFFF',
            fontFamily: 'Arial Black, sans-serif',
            opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          JupUSD
        </div>
        <div
          style={{
            fontSize: 24,
            color: '#FFD93D',
            fontFamily: 'Arial, sans-serif',
            marginTop: 8,
            opacity: interpolate(frame, [40, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          The stablecoin built for DeFi power users
        </div>

        {/* Feature list */}
        <div style={{ marginTop: 40 }}>
          {features.map((feat, i) => {
            const featOpacity = interpolate(frame - feat.delay, [0, 15], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            const featX = interpolate(frame - feat.delay, [0, 15], [30, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            });
            return (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  marginBottom: 16,
                  opacity: featOpacity,
                  transform: `translateX(${featX}px)`,
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: '#FFD93D',
                    boxShadow: '0 0 10px #FFD93D60',
                    flexShrink: 0,
                  }}
                />
                <div style={{ fontSize: 20, color: '#FFFFFFCC', fontFamily: 'Arial, sans-serif' }}>
                  {feat.text}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          left: '50%',
          transform: 'translateX(-50%)',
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
