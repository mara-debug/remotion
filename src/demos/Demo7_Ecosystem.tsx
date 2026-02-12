import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARKER, JUPITER_DARK, JUPITER_BLUE, JUPITER_PURPLE } from '../lib/constants';

// Demo 7: Ecosystem Orbital — Products orbiting around Jupiter core
export const Demo7_Ecosystem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const centerScale = spring({ frame: frame - 10, fps, config: { damping: 10 } });

  const products = [
    { name: 'Swap', color: JUPITER_GREEN, orbit: 200, speed: 0.015, delay: 30 },
    { name: 'Perps', color: JUPITER_BLUE, orbit: 200, speed: -0.012, delay: 40 },
    { name: 'DCA', color: JUPITER_PURPLE, orbit: 320, speed: 0.01, delay: 50 },
    { name: 'Limit', color: '#FF6B6B', orbit: 320, speed: -0.008, delay: 60 },
    { name: 'JupSOL', color: '#FFD93D', orbit: 320, speed: 0.013, delay: 70 },
    { name: 'Lend', color: '#00BFA5', orbit: 200, speed: -0.018, delay: 80 },
    { name: 'JupUSD', color: '#FFA500', orbit: 440, speed: 0.007, delay: 90 },
    { name: 'Jupnet', color: '#E040FB', orbit: 440, speed: -0.009, delay: 100 },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Background stars */}
      {Array.from({ length: 50 }, (_, i) => {
        const sx = (Math.sin(i * 123.456) * 0.5 + 0.5) * 1920;
        const sy = (Math.cos(i * 789.012) * 0.5 + 0.5) * 1080;
        const twinkle = Math.sin(frame * 0.05 + i) * 0.5 + 0.5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: sx,
              top: sy,
              width: 2,
              height: 2,
              borderRadius: '50%',
              background: '#FFFFFF',
              opacity: twinkle * 0.3,
            }}
          />
        );
      })}

      {/* Orbit rings */}
      {[200, 320, 440].map((r, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `calc(50% - ${r}px)`,
            top: `calc(50% - ${r * 0.4}px)`,
            width: r * 2,
            height: r * 0.8,
            borderRadius: '50%',
            border: `1px solid rgba(0,209,140,${0.06 - i * 0.015})`,
            opacity: interpolate(frame, [10, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        />
      ))}

      {/* Center: Jupiter */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          transform: `translate(-50%, -50%) scale(${centerScale})`,
        }}
      >
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${JUPITER_GREEN}, ${JUPITER_BLUE})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 60px ${JUPITER_GREEN}40, 0 0 120px ${JUPITER_GREEN}15`,
          }}
        >
          <div style={{ fontSize: 22, fontWeight: 900, color: '#FFF', fontFamily: 'Arial Black, sans-serif', letterSpacing: 1 }}>
            JUPITER
          </div>
        </div>
      </div>

      {/* Orbiting products */}
      {products.map((prod, i) => {
        const offset = (i / products.length) * Math.PI * 2;
        const angle = offset + frame * prod.speed;
        const x = Math.cos(angle) * prod.orbit;
        const y = Math.sin(angle) * prod.orbit * 0.4;
        const zIndex = Math.sin(angle) > 0 ? 10 : 1;
        const productScale = spring({ frame: frame - prod.delay, fps, config: { damping: 12 } });
        const behindScale = 0.7 + (Math.sin(angle) + 1) * 0.15;

        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `calc(50% + ${x}px - 36px)`,
              top: `calc(50% + ${y}px - 36px)`,
              zIndex,
              transform: `scale(${productScale * behindScale})`,
              opacity: productScale,
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: `${prod.color}20`,
                border: `2px solid ${prod.color}60`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: `0 0 20px ${prod.color}30`,
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: prod.color, fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
                {prod.name}
              </div>
            </div>
          </div>
        );
      })}

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          opacity: interpolate(frame, [100, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 20, color: JUPITER_GREEN, fontFamily: 'Arial, sans-serif', letterSpacing: 6 }}>
          THE JUPITER ECOSYSTEM
        </div>
        <div style={{ fontSize: 44, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif', marginTop: 8 }}>
          One Platform. Infinite Possibilities.
        </div>
      </div>

      {/* Bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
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
