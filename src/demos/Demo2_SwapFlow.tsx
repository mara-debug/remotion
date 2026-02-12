import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { JUPITER_GREEN, JUPITER_DARK, JUPITER_DARKER, JUPITER_BLUE } from '../lib/constants';

// Demo 2: Swap Animation — SOL → USDC with route visualization
export const Demo2_SwapFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardScale = spring({ frame: frame - 10, fps, config: { damping: 12 } });
  const routeProgress = interpolate(frame, [60, 140], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const swapFlash = interpolate(frame, [140, 150, 160], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const successOpacity = interpolate(frame, [160, 180], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Route nodes
  const routes = [
    { name: 'Orca', x: 600, y: 380 },
    { name: 'Raydium', x: 760, y: 300 },
    { name: 'Meteora', x: 760, y: 460 },
    { name: 'Phoenix', x: 960, y: 340 },
    { name: 'Lifinity', x: 960, y: 420 },
  ];

  const dotPositions = routes.map((r, i) => {
    const nodeProgress = interpolate(routeProgress, [i * 0.15, i * 0.15 + 0.2], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
    return { ...r, opacity: nodeProgress, scale: nodeProgress };
  });

  // Animated flow line
  const lineLength = interpolate(routeProgress, [0, 1], [0, 100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: JUPITER_DARKER }}>
      {/* Background grid */}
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
          JUPITER SWAP
        </div>
        <div style={{ fontSize: 48, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif', marginTop: 8 }}>
          Best Route. Best Price.
        </div>
      </div>

      {/* Swap Card */}
      <div
        style={{
          position: 'absolute',
          left: 200,
          top: 280,
          transform: `scale(${cardScale})`,
          width: 320,
          background: `linear-gradient(145deg, ${JUPITER_DARK}, #1a2238)`,
          borderRadius: 20,
          border: `1px solid ${JUPITER_GREEN}30`,
          padding: '30px',
          boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 40px ${JUPITER_GREEN}10`,
        }}
      >
        {/* From */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: '#FFFFFF40', fontFamily: 'Arial, sans-serif', letterSpacing: 2 }}>FROM</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #9945FF, #14F195)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 900,
                  color: '#FFF',
                  fontFamily: 'Arial, sans-serif',
                }}
              >
                SOL
              </div>
              <div style={{ fontSize: 24, color: '#FFF', fontWeight: 700, fontFamily: 'Arial, sans-serif' }}>
                Solana
              </div>
            </div>
            <div style={{ fontSize: 28, color: '#FFF', fontWeight: 900, fontFamily: 'Arial Black, sans-serif' }}>
              100
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div style={{ textAlign: 'center', fontSize: 24, color: JUPITER_GREEN, margin: '10px 0' }}>&#8595;</div>

        {/* To */}
        <div>
          <div style={{ fontSize: 12, color: '#FFFFFF40', fontFamily: 'Arial, sans-serif', letterSpacing: 2 }}>TO</div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  background: '#2775CA',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  fontWeight: 900,
                  color: '#FFF',
                  fontFamily: 'Arial, sans-serif',
                }}
              >
                $
              </div>
              <div style={{ fontSize: 24, color: '#FFF', fontWeight: 700, fontFamily: 'Arial, sans-serif' }}>
                USDC
              </div>
            </div>
            <div style={{ fontSize: 28, color: JUPITER_GREEN, fontWeight: 900, fontFamily: 'Arial Black, sans-serif' }}>
              {interpolate(frame, [140, 170], [0, 14850], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }).toFixed(0)}
            </div>
          </div>
        </div>
      </div>

      {/* Route visualization */}
      {dotPositions.map((node, i) => (
        <div key={i}>
          {/* Connection lines */}
          <div
            style={{
              position: 'absolute',
              left: node.x,
              top: node.y,
              width: 12,
              height: 12,
              borderRadius: '50%',
              background: JUPITER_GREEN,
              transform: `scale(${node.scale})`,
              opacity: node.opacity,
              boxShadow: `0 0 20px ${JUPITER_GREEN}80`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: node.x - 20,
              top: node.y + 18,
              fontSize: 11,
              color: '#FFFFFF60',
              fontFamily: 'Arial, sans-serif',
              opacity: node.opacity,
              textAlign: 'center',
              width: 52,
            }}
          >
            {node.name}
          </div>
        </div>
      ))}

      {/* Flow beam */}
      <svg
        style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        width="1920"
        height="1080"
      >
        <defs>
          <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={JUPITER_GREEN} stopOpacity={0.8} />
            <stop offset="100%" stopColor={JUPITER_BLUE} stopOpacity={0.8} />
          </linearGradient>
        </defs>
        <path
          d="M520 390 C600 380, 700 340, 766 306 M520 390 C600 400, 700 450, 766 466 M772 306 C850 320, 900 335, 966 346 M772 466 C850 440, 900 425, 966 426 M972 346 L1200 386 M972 426 L1200 386"
          stroke="url(#routeGrad)"
          strokeWidth={2}
          fill="none"
          strokeDasharray="8 4"
          strokeDashoffset={-frame * 2}
          opacity={routeProgress * 0.6}
        />
      </svg>

      {/* Destination */}
      <div
        style={{
          position: 'absolute',
          left: 1180,
          top: 370,
          opacity: interpolate(routeProgress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
        }}
      >
        <div
          style={{
            width: 24,
            height: 24,
            borderRadius: '50%',
            background: JUPITER_GREEN,
            boxShadow: `0 0 30px ${JUPITER_GREEN}`,
          }}
        />
      </div>

      {/* Success flash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: JUPITER_GREEN,
          opacity: swapFlash * 0.15,
        }}
      />

      {/* Success message */}
      <div
        style={{
          position: 'absolute',
          right: 200,
          top: 280,
          opacity: successOpacity,
          textAlign: 'right',
        }}
      >
        <div style={{ fontSize: 20, color: JUPITER_GREEN, fontFamily: 'Arial, sans-serif', letterSpacing: 2 }}>
          &#10003; SWAP COMPLETE
        </div>
        <div style={{ fontSize: 42, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif', marginTop: 12 }}>
          Best Price
        </div>
        <div style={{ fontSize: 42, color: '#FFFFFF', fontFamily: 'Arial Black, sans-serif' }}>
          Guaranteed
        </div>
        <div style={{ fontSize: 16, color: '#FFFFFF40', fontFamily: 'Arial, sans-serif', marginTop: 16 }}>
          Routed across 5 DEXs for optimal execution
        </div>
      </div>

      {/* Bottom bar */}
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
