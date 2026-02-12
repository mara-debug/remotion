import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARKER, JUPITER_DARK, JUPITER_BLUE, JUPITER_PURPLE } from '../lib/constants';

// Demo 9: Jupnet Omnichain — Network nodes connecting across chains
export const Demo9_Jupnet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const chains = [
    { name: 'Solana', x: 960, y: 400, color: '#9945FF', size: 90, delay: 20 },
    { name: 'Ethereum', x: 500, y: 300, color: '#627EEA', size: 70, delay: 40 },
    { name: 'Arbitrum', x: 600, y: 600, color: '#28A0F0', size: 60, delay: 55 },
    { name: 'Base', x: 1300, y: 280, color: '#0052FF', size: 60, delay: 65 },
    { name: 'BSC', x: 1400, y: 550, color: '#F3BA2F', size: 60, delay: 75 },
    { name: 'Polygon', x: 400, y: 480, color: '#8247E5', size: 55, delay: 85 },
  ];

  // Animated connections
  const connections = [
    [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [3, 4],
  ];

  const titleOpacity = interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Packet animation along connections
  const packets = connections.map((conn, i) => {
    const from = chains[conn[0]];
    const to = chains[conn[1]];
    const t = ((frame * 0.008 + i * 0.15) % 1);
    const px = from.x + (to.x - from.x) * t;
    const py = from.y + (to.y - from.y) * t;
    const opacity = Math.sin(t * Math.PI) * 0.8;
    return { x: px, y: py, opacity };
  });

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Subtle grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `radial-gradient(circle at 50% 40%, ${JUPITER_DARK} 0%, ${JUPITER_DARKER} 70%)`,
        }}
      />

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 60,
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          opacity: titleOpacity,
        }}
      >
        <div style={{ fontSize: 18, color: '#E040FB', fontFamily: 'Arial, sans-serif', letterSpacing: 6 }}>
          COMING SOON
        </div>
        <div style={{ fontSize: 64, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif', marginTop: 8 }}>
          Jupnet
        </div>
        <div style={{ fontSize: 22, color: '#FFFFFF60', fontFamily: 'Arial, sans-serif', marginTop: 8 }}>
          The Omnichain Liquidity Network
        </div>
      </div>

      {/* Connection lines */}
      <svg style={{ position: 'absolute', inset: 0 }} width="1920" height="1080">
        {connections.map((conn, i) => {
          const from = chains[conn[0]];
          const to = chains[conn[1]];
          const lineOpacity = interpolate(frame, [Math.max(from.delay, to.delay), Math.max(from.delay, to.delay) + 20], [0, 0.15], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          return (
            <line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={JUPITER_GREEN}
              strokeWidth={1}
              opacity={lineOpacity}
              strokeDasharray="4 4"
              strokeDashoffset={-frame * 0.5}
            />
          );
        })}
      </svg>

      {/* Animated packets */}
      {packets.map((p, i) => {
        const showPackets = interpolate(frame, [100, 110], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: p.x - 4,
              top: p.y - 4,
              width: 8,
              height: 8,
              borderRadius: '50%',
              background: JUPITER_GREEN,
              opacity: p.opacity * showPackets,
              boxShadow: `0 0 12px ${JUPITER_GREEN}`,
            }}
          />
        );
      })}

      {/* Chain nodes */}
      {chains.map((chain, i) => {
        const nodeScale = spring({ frame: frame - chain.delay, fps, config: { damping: 10 } });
        const pulse = i === 0 ? 1 + Math.sin(frame * 0.05) * 0.05 : 1;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: chain.x - chain.size / 2,
              top: chain.y - chain.size / 2,
              transform: `scale(${nodeScale * pulse})`,
              opacity: nodeScale,
            }}
          >
            <div
              style={{
                width: chain.size,
                height: chain.size,
                borderRadius: '50%',
                background: `${chain.color}20`,
                border: `2px solid ${chain.color}80`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: i === 0 ? `0 0 40px ${chain.color}30` : `0 0 20px ${chain.color}15`,
              }}
            >
              <div
                style={{
                  fontSize: i === 0 ? 16 : 12,
                  fontWeight: 700,
                  color: chain.color,
                  fontFamily: 'Arial, sans-serif',
                  textAlign: 'center',
                }}
              >
                {chain.name}
              </div>
            </div>
          </div>
        );
      })}

      {/* Bottom tagline */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          left: '50%',
          transform: 'translateX(-50%)',
          textAlign: 'center',
          opacity: interpolate(frame, [140, 160], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 24, color: '#FFFFFF', fontFamily: 'Arial, sans-serif' }}>
          Aggregate liquidity across <span style={{ color: JUPITER_GREEN, fontWeight: 700 }}>every chain</span>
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
