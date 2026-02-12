import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARK, JUPITER_DARKER, STATS } from '../lib/constants';

// Demo 1: Cinematic Hero Launch — Jupiter logo reveal with particle explosion
export const Demo1_HeroLaunch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame: frame - 20, fps, config: { damping: 8, mass: 0.6 } });
  const titleOpacity = interpolate(frame, [50, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [70, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const statsOpacity = interpolate(frame, [100, 120], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bgPulse = 1 + Math.sin(frame * 0.03) * 0.02;

  // Particle ring
  const particles = Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2 + frame * 0.01;
    const radius = interpolate(frame, [20, 60], [0, 300], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    const opacity = interpolate(frame, [20, 40, 100, 120], [0, 0.8, 0.8, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return { x, y, opacity, size: 4 + Math.sin(i + frame * 0.05) * 2 };
  });

  // Radial glow
  const glowSize = interpolate(frame, [15, 50], [0, 600], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const glowOpacity = interpolate(frame, [15, 40, 160, 200], [0, 0.4, 0.4, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const ctaOpacity = interpolate(frame, [150, 170], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const ctaY = interpolate(frame, [150, 170], [30, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Animated background gradient */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at 50% 50%, ${JUPITER_DARK} 0%, ${JUPITER_DARKER} 70%)`,
          transform: `scale(${bgPulse})`,
        }}
      />

      {/* Grid lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(0,209,140,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,209,140,0.03) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          transform: `translateY(${frame * 0.3}px)`,
        }}
      />

      {/* Central glow */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '40%',
          width: glowSize,
          height: glowSize,
          marginLeft: -glowSize / 2,
          marginTop: -glowSize / 2,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${JUPITER_GREEN}40, transparent 70%)`,
          opacity: glowOpacity,
        }}
      />

      {/* Particles */}
      {particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `calc(50% + ${p.x}px)`,
            top: `calc(40% + ${p.y}px)`,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            backgroundColor: JUPITER_GREEN,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 3}px ${JUPITER_GREEN}`,
          }}
        />
      ))}

      {/* Jupiter "J" Logo */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '40%',
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          fontSize: 160,
          fontWeight: 900,
          fontFamily: 'Arial Black, sans-serif',
          color: JUPITER_GREEN,
          textShadow: `0 0 60px ${JUPITER_GREEN}80, 0 0 120px ${JUPITER_GREEN}40`,
          letterSpacing: -5,
        }}
      >
        &#9795;
      </div>

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '55%',
          transform: 'translateX(-50%)',
          opacity: titleOpacity,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 900,
            fontFamily: 'Arial Black, sans-serif',
            color: '#FFFFFF',
            letterSpacing: 8,
          }}
        >
          JUPITER
        </div>
      </div>

      {/* Subtitle */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: '65%',
          transform: 'translateX(-50%)',
          opacity: subtitleOpacity,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 28,
            fontWeight: 400,
            fontFamily: 'Arial, sans-serif',
            color: JUPITER_GREEN,
            letterSpacing: 6,
          }}
        >
          THE DEFI SUPERAPP
        </div>
      </div>

      {/* Stats row */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          gap: 80,
          opacity: statsOpacity,
        }}
      >
        {[
          { label: 'TVL', value: STATS.tvl },
          { label: 'MARKET SHARE', value: STATS.marketShare },
          { label: 'USERS', value: STATS.users },
        ].map((stat, i) => (
          <div key={i} style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 42, fontWeight: 900, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif' }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 14, color: '#FFFFFF80', letterSpacing: 3, fontFamily: 'Arial, sans-serif', marginTop: 8 }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          left: '50%',
          transform: `translateX(-50%) translateY(${ctaY}px)`,
          opacity: ctaOpacity,
          fontSize: 18,
          color: '#FFFFFF60',
          fontFamily: 'Arial, sans-serif',
          letterSpacing: 4,
        }}
      >
        jup.ag
      </div>
    </AbsoluteFill>
  );
};
