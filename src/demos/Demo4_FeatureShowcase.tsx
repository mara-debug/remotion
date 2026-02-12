import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARKER, JUPITER_DARK, JUPITER_BLUE, JUPITER_PURPLE } from '../lib/constants';

// Demo 4: Feature Cards Cascade — Products fly in one by one
export const Demo4_FeatureShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const features = [
    { icon: '&#8644;', title: 'Swap', desc: 'Best price across 20+ DEXs', color: JUPITER_GREEN, delay: 20 },
    { icon: '&#8599;', title: 'Perps', desc: 'Up to 250x leverage on BTC/ETH/SOL', color: JUPITER_BLUE, delay: 45 },
    { icon: '&#8635;', title: 'DCA', desc: 'Dollar-cost average any token pair', color: JUPITER_PURPLE, delay: 70 },
    { icon: '&#9776;', title: 'Limit Orders', desc: 'Set your price. We execute.', color: '#FF6B6B', delay: 95 },
    { icon: '&#9733;', title: 'JupSOL', desc: 'Liquid staking with MEV rewards', color: '#FFD93D', delay: 120 },
    { icon: '&#9878;', title: 'Jupiter Lend', desc: '$1B+ supplied in 8 days', color: '#00BFA5', delay: 145 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Ambient orb */}
      <div
        style={{
          position: 'absolute',
          right: -200,
          top: -200,
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${JUPITER_GREEN}06, transparent 70%)`,
        }}
      />

      {/* Header */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: 120,
          opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 20, color: JUPITER_GREEN, fontFamily: 'Arial, sans-serif', letterSpacing: 4 }}>
          THE DEFI SUPERAPP
        </div>
        <div style={{ fontSize: 60, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif', marginTop: 8 }}>
          Everything You Need
        </div>
      </div>

      {/* Feature cards grid */}
      <div
        style={{
          position: 'absolute',
          top: 260,
          left: 120,
          right: 120,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 24,
        }}
      >
        {features.map((feat, i) => {
          const enter = spring({ frame: frame - feat.delay, fps, config: { damping: 12, mass: 0.8 } });
          const slideX = interpolate(enter, [0, 1], [-60, 0]);

          return (
            <div
              key={i}
              style={{
                width: 520,
                padding: '32px 36px',
                background: `linear-gradient(135deg, ${JUPITER_DARK}, #151d30)`,
                borderRadius: 16,
                border: `1px solid ${feat.color}20`,
                transform: `translateX(${slideX}px)`,
                opacity: enter,
                display: 'flex',
                gap: 20,
                alignItems: 'center',
              }}
            >
              {/* Icon circle */}
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 14,
                  background: `${feat.color}15`,
                  border: `1px solid ${feat.color}30`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 28,
                  color: feat.color,
                  flexShrink: 0,
                }}
                dangerouslySetInnerHTML={{ __html: feat.icon }}
              />
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: '#FFFFFF', fontFamily: 'Arial, sans-serif' }}>
                  {feat.title}
                </div>
                <div style={{ fontSize: 15, color: '#FFFFFF60', fontFamily: 'Arial, sans-serif', marginTop: 4 }}>
                  {feat.desc}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom bar */}
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: interpolate(frame, [180, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          display: 'flex',
          alignItems: 'center',
          gap: 16,
        }}
      >
        <div style={{ fontSize: 16, color: '#FFFFFF40', fontFamily: 'Arial, sans-serif', letterSpacing: 4 }}>
          jup.ag
        </div>
      </div>
    </AbsoluteFill>
  );
};
