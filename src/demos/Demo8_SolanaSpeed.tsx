import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARKER, JUPITER_DARK, SOLANA_PURPLE, SOLANA_GREEN } from '../lib/constants';

// Demo 8: Solana Speed — Lightning-fast transactions visualization
export const Demo8_SolanaSpeed: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Speed lines
  const lines = Array.from({ length: 20 }, (_, i) => {
    const y = 100 + (i / 20) * 880;
    const speed = 15 + (i % 5) * 5;
    const x = ((frame * speed + i * 200) % 2400) - 400;
    const width = 60 + (i % 4) * 40;
    const opacity = 0.03 + (i % 3) * 0.02;
    return { x, y, width, opacity };
  });

  // Transaction blocks
  const txBlocks = Array.from({ length: 6 }, (_, i) => ({
    delay: 30 + i * 20,
    label: ['Swap SOL → USDC', 'Perp Long BTC 50x', 'DCA Buy ETH', 'Limit Order JUP', 'Stake JupSOL', 'Lend USDC'][i],
    time: ['0.4s', '0.3s', '0.5s', '0.4s', '0.3s', '0.4s'][i],
  }));

  const counterVal = interpolate(frame, [40, 120], [0, 400], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const msVal = interpolate(frame, [40, 120], [2000, 400], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Speed lines */}
      {lines.map((l, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: l.x,
            top: l.y,
            width: l.width,
            height: 1,
            background: `linear-gradient(90deg, transparent, ${SOLANA_GREEN}${Math.floor(l.opacity * 255).toString(16).padStart(2, '0')}, transparent)`,
          }}
        />
      ))}

      {/* Title */}
      <div
        style={{
          position: 'absolute',
          top: 80,
          left: 120,
          opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 18, color: SOLANA_GREEN, fontFamily: 'Arial, sans-serif', letterSpacing: 4 }}>
          POWERED BY SOLANA
        </div>
        <div style={{ fontSize: 56, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif', marginTop: 8 }}>
          Lightning Fast. Pennies to Trade.
        </div>
      </div>

      {/* Big speed counter */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 280,
          opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 120, fontWeight: 900, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif' }}>
          {msVal.toFixed(0)}
          <span style={{ fontSize: 40, color: '#FFFFFF60' }}>ms</span>
        </div>
        <div style={{ fontSize: 20, color: '#FFFFFF40', fontFamily: 'Arial, sans-serif', letterSpacing: 2 }}>
          AVERAGE TRANSACTION FINALITY
        </div>
      </div>

      {/* Fee display */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 480,
          opacity: interpolate(frame, [60, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 900, fontFamily: 'Arial Black, sans-serif' }}>
          <span style={{ color: JUPITER_GREEN }}>$0.01</span>
        </div>
        <div style={{ fontSize: 20, color: '#FFFFFF40', fontFamily: 'Arial, sans-serif', letterSpacing: 2 }}>
          TYPICAL NETWORK FEE
        </div>
      </div>

      {/* Transaction feed */}
      <div
        style={{
          position: 'absolute',
          right: 120,
          top: 260,
          width: 500,
        }}
      >
        <div
          style={{
            fontSize: 14,
            color: '#FFFFFF40',
            fontFamily: 'Arial, sans-serif',
            letterSpacing: 3,
            marginBottom: 16,
            opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
          }}
        >
          LIVE TRANSACTIONS
        </div>
        {txBlocks.map((tx, i) => {
          const txSpring = spring({ frame: frame - tx.delay, fps, config: { damping: 14 } });
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '14px 20px',
                marginBottom: 8,
                background: `${JUPITER_DARK}90`,
                borderRadius: 10,
                border: `1px solid ${JUPITER_GREEN}15`,
                transform: `translateX(${interpolate(txSpring, [0, 1], [50, 0])}px)`,
                opacity: txSpring,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: JUPITER_GREEN,
                    boxShadow: `0 0 8px ${JUPITER_GREEN}`,
                  }}
                />
                <div style={{ fontSize: 15, color: '#FFFFFFCC', fontFamily: 'Arial, sans-serif' }}>{tx.label}</div>
              </div>
              <div style={{ fontSize: 14, color: JUPITER_GREEN, fontFamily: 'Arial, sans-serif', fontWeight: 700 }}>
                {tx.time}
              </div>
            </div>
          );
        })}
      </div>

      {/* Solana + Jupiter logos */}
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          opacity: interpolate(frame, [160, 180], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div style={{ fontSize: 16, color: SOLANA_PURPLE, fontFamily: 'Arial, sans-serif', fontWeight: 700, letterSpacing: 2 }}>
          SOLANA
        </div>
        <div style={{ fontSize: 16, color: '#FFFFFF30' }}>&#215;</div>
        <div style={{ fontSize: 16, color: JUPITER_GREEN, fontFamily: 'Arial, sans-serif', fontWeight: 700, letterSpacing: 2 }}>
          JUPITER
        </div>
      </div>
    </AbsoluteFill>
  );
};
