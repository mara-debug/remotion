import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARKER, JUPITER_DARK, JUPITER_PURPLE, JUPITER_BLUE } from '../lib/constants';

// Demo 3: Animated Stats Dashboard — Counting numbers with cinematic reveals
export const Demo3_StatsCounter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stats = [
    { label: 'Total Volume', value: 150, suffix: 'B+', prefix: '$', color: JUPITER_GREEN, delay: 30 },
    { label: 'Total Value Locked', value: 3, suffix: 'B+', prefix: '$', color: JUPITER_BLUE, delay: 50 },
    { label: 'Unique Users', value: 2, suffix: 'M+', prefix: '', color: JUPITER_PURPLE, delay: 70 },
    { label: 'DEXs Aggregated', value: 20, suffix: '+', prefix: '', color: '#FF6B6B', delay: 90 },
    { label: 'Market Share', value: 95, suffix: '%', prefix: '', color: JUPITER_GREEN, delay: 110 },
    { label: 'Max Leverage', value: 250, suffix: 'x', prefix: '', color: '#FFD93D', delay: 130 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Background gradient orbs */}
      <div
        style={{
          position: 'absolute',
          left: '20%',
          top: '20%',
          width: 500,
          height: 500,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${JUPITER_GREEN}08, transparent 70%)`,
          transform: `scale(${1 + Math.sin(frame * 0.02) * 0.1})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          right: '10%',
          bottom: '20%',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${JUPITER_PURPLE}08, transparent 70%)`,
          transform: `scale(${1 + Math.cos(frame * 0.02) * 0.1})`,
        }}
      />

      {/* Title */}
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
        <div style={{ fontSize: 20, color: JUPITER_GREEN, fontFamily: 'Arial, sans-serif', letterSpacing: 6 }}>
          JUPITER BY THE NUMBERS
        </div>
        <div style={{ fontSize: 56, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif', marginTop: 12 }}>
          Dominating Solana DeFi
        </div>
      </div>

      {/* Stats Grid */}
      <div
        style={{
          position: 'absolute',
          top: 280,
          left: 0,
          right: 0,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          gap: 40,
          padding: '0 120px',
        }}
      >
        {stats.map((stat, i) => {
          const cardSpring = spring({ frame: frame - stat.delay, fps, config: { damping: 12 } });
          const countProgress = interpolate(frame - stat.delay, [10, 60], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const currentValue = Math.floor(countProgress * stat.value);

          return (
            <div
              key={i}
              style={{
                width: 480,
                padding: '36px 40px',
                background: `linear-gradient(145deg, ${JUPITER_DARK}CC, ${JUPITER_DARKER}CC)`,
                borderRadius: 20,
                border: `1px solid ${stat.color}20`,
                transform: `scale(${cardSpring})`,
                opacity: cardSpring,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Accent line */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: `${countProgress * 100}%`,
                  height: 3,
                  background: stat.color,
                  boxShadow: `0 0 20px ${stat.color}80`,
                }}
              />

              <div style={{ fontSize: 14, color: '#FFFFFF50', fontFamily: 'Arial, sans-serif', letterSpacing: 3 }}>
                {stat.label.toUpperCase()}
              </div>
              <div
                style={{
                  fontSize: 56,
                  fontWeight: 900,
                  color: stat.color,
                  fontFamily: 'Arial Black, sans-serif',
                  marginTop: 8,
                  textShadow: `0 0 30px ${stat.color}40`,
                }}
              >
                {stat.prefix}{currentValue}{stat.suffix}
              </div>
            </div>
          );
        })}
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
