const planetStyles = {
  pluton: {
    background: `
      radial-gradient(circle at 35% 35%, #e8d5f5 0%, transparent 40%),
      radial-gradient(circle at 65% 60%, #8b5fbf 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, #c4a0e8 0%, #6a3d9a 50%, #3d1f6d 100%)
    `,
    boxShadow: '0 0 30px rgba(167, 139, 250, 0.4), inset -8px -6px 20px rgba(0,0,0,0.5), inset 4px 4px 15px rgba(255,255,255,0.15)',
  },
  mars: {
    background: `
      radial-gradient(circle at 30% 30%, #f5a689 0%, transparent 35%),
      radial-gradient(ellipse at 55% 45%, #c0452a 0%, transparent 50%),
      radial-gradient(circle at 70% 70%, #8b2010 0%, transparent 40%),
      radial-gradient(circle at 50% 50%, #e8634a 0%, #c0452a 40%, #7a1a0a 100%)
    `,
    boxShadow: '0 0 30px rgba(248, 113, 113, 0.4), inset -8px -6px 20px rgba(0,0,0,0.5), inset 4px 4px 15px rgba(255,200,180,0.2)',
  },
  jupiter: {
    background: `
      repeating-linear-gradient(
        0deg,
        #d4a574 0px, #d4a574 4px,
        #e8c49a 4px, #e8c49a 7px,
        #c48a5a 7px, #c48a5a 10px,
        #f0d4a8 10px, #f0d4a8 14px,
        #b87840 14px, #b87840 17px,
        #e0b888 17px, #e0b888 22px,
        #cc9050 22px, #cc9050 25px
      )
    `,
    boxShadow: '0 0 35px rgba(251, 146, 60, 0.4), inset -8px -6px 20px rgba(0,0,0,0.4), inset 4px 4px 15px rgba(255,255,255,0.15)',
    extraStyle: {
      borderRadius: '50%',
      overflow: 'hidden',
    },
    spot: true,
  },
  saturne: {
    background: `
      radial-gradient(circle at 35% 35%, #f5e6a3 0%, transparent 40%),
      radial-gradient(circle at 60% 55%, #d4a840 0%, transparent 45%),
      radial-gradient(circle at 50% 50%, #e8cc6a 0%, #c4a030 40%, #8a7020 100%)
    `,
    boxShadow: '0 0 30px rgba(250, 204, 21, 0.4), inset -8px -6px 20px rgba(0,0,0,0.4), inset 4px 4px 15px rgba(255,255,220,0.2)',
    rings: true,
  },
  neptune: {
    background: `
      radial-gradient(circle at 30% 35%, #7dd3fc 0%, transparent 35%),
      radial-gradient(circle at 60% 50%, #1a6eb0 0%, transparent 50%),
      radial-gradient(circle at 45% 65%, #0c4a7a 0%, transparent 40%),
      radial-gradient(circle at 50% 50%, #38bdf8 0%, #1e6ea1 40%, #0c3d5a 100%)
    `,
    boxShadow: '0 0 35px rgba(56, 189, 248, 0.4), inset -8px -6px 20px rgba(0,0,0,0.5), inset 4px 4px 15px rgba(200,240,255,0.2)',
  },
  techcode: {
    background: `
      radial-gradient(circle at 35% 30%, #67e8f9 0%, transparent 35%),
      radial-gradient(circle at 60% 55%, #0891b2 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, #06b6d4 0%, #0e7490 45%, #164e63 100%)
    `,
    boxShadow: '0 0 30px rgba(6, 182, 212, 0.5), inset -8px -6px 20px rgba(0,0,0,0.5), inset 4px 4px 15px rgba(200,255,255,0.2)',
    circuits: true,
  },
  vibecoding: {
    background: `
      radial-gradient(circle at 30% 30%, #c4b5fd 0%, transparent 35%),
      radial-gradient(circle at 65% 55%, #7c3aed 0%, transparent 50%),
      radial-gradient(circle at 50% 50%, #8b5cf6 0%, #6d28d9 45%, #4c1d95 100%)
    `,
    boxShadow: '0 0 35px rgba(139, 92, 246, 0.5), inset -8px -6px 20px rgba(0,0,0,0.5), inset 4px 4px 15px rgba(220,200,255,0.25)',
    sparkles: true,
  },
};

export default function Planet({ planetId, size = 80, isCompleted, isUnlocked }) {
  const style = planetStyles[planetId];
  if (!style) return null;

  const glowOpacity = isCompleted ? 0.6 : isUnlocked ? 0.4 : 0.1;

  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      {/* Planet body */}
      <div style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: style.background,
        boxShadow: isUnlocked ? style.boxShadow : 'inset -8px -6px 20px rgba(0,0,0,0.7)',
        filter: isUnlocked ? 'none' : 'grayscale(0.8) brightness(0.4)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'all 0.4s ease',
        ...style.extraStyle,
      }}>
        {/* Atmosphere glow */}
        <div style={{
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          width: '120%',
          height: '120%',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2) 0%, transparent 60%)',
          pointerEvents: 'none',
        }} />

        {/* Jupiter's Great Red Spot */}
        {style.spot && (
          <div style={{
            position: 'absolute',
            bottom: '28%',
            right: '22%',
            width: size * 0.22,
            height: size * 0.15,
            borderRadius: '50%',
            background: 'radial-gradient(ellipse, #c44a20, #a03518)',
            boxShadow: 'inset 1px 1px 3px rgba(255,255,255,0.1)',
            transform: 'rotate(-15deg)',
          }} />
        )}

        {/* Surface craters for Pluton and Mars */}
        {(planetId === 'pluton' || planetId === 'mars') && (
          <>
            <div style={{
              position: 'absolute',
              top: '25%',
              left: '60%',
              width: size * 0.12,
              height: size * 0.12,
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.15)',
              boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.2)',
            }} />
            <div style={{
              position: 'absolute',
              top: '55%',
              left: '30%',
              width: size * 0.08,
              height: size * 0.08,
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.12)',
              boxShadow: 'inset 1px 1px 2px rgba(0,0,0,0.15)',
            }} />
          </>
        )}

        {/* Techcode circuit lines */}
        {style.circuits && (
          <>
            <div style={{
              position: 'absolute',
              top: '20%',
              left: '25%',
              width: size * 0.5,
              height: '1px',
              background: 'rgba(103, 232, 249, 0.4)',
              boxShadow: '0 0 4px rgba(103, 232, 249, 0.3)',
            }} />
            <div style={{
              position: 'absolute',
              top: '20%',
              right: '25%',
              width: '1px',
              height: size * 0.3,
              background: 'rgba(103, 232, 249, 0.4)',
              boxShadow: '0 0 4px rgba(103, 232, 249, 0.3)',
            }} />
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '15%',
              width: size * 0.35,
              height: '1px',
              background: 'rgba(103, 232, 249, 0.3)',
            }} />
            <div style={{
              position: 'absolute',
              top: '40%',
              left: '45%',
              width: size * 0.06,
              height: size * 0.06,
              borderRadius: '50%',
              background: 'rgba(103, 232, 249, 0.5)',
              boxShadow: '0 0 6px rgba(103, 232, 249, 0.4)',
            }} />
          </>
        )}

        {/* Vibecoding sparkles */}
        {style.sparkles && (
          <>
            <div style={{
              position: 'absolute',
              top: '20%',
              left: '30%',
              width: size * 0.05,
              height: size * 0.05,
              background: 'rgba(196, 181, 253, 0.8)',
              borderRadius: '50%',
              boxShadow: '0 0 8px rgba(196, 181, 253, 0.6)',
              animation: 'twinkle 2s ease-in-out infinite',
            }} />
            <div style={{
              position: 'absolute',
              top: '55%',
              left: '65%',
              width: size * 0.04,
              height: size * 0.04,
              background: 'rgba(196, 181, 253, 0.7)',
              borderRadius: '50%',
              boxShadow: '0 0 6px rgba(196, 181, 253, 0.5)',
              animation: 'twinkle 2.5s ease-in-out infinite 0.5s',
            }} />
            <div style={{
              position: 'absolute',
              top: '35%',
              left: '60%',
              width: size * 0.06,
              height: size * 0.06,
              background: 'rgba(167, 139, 250, 0.6)',
              borderRadius: '50%',
              boxShadow: '0 0 10px rgba(167, 139, 250, 0.4)',
              animation: 'twinkle 3s ease-in-out infinite 1s',
            }} />
          </>
        )}

        {/* Neptune clouds */}
        {planetId === 'neptune' && (
          <>
            <div style={{
              position: 'absolute',
              top: '30%',
              left: '15%',
              width: size * 0.4,
              height: size * 0.06,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.12)',
              transform: 'rotate(-5deg)',
            }} />
            <div style={{
              position: 'absolute',
              top: '55%',
              left: '25%',
              width: size * 0.35,
              height: size * 0.05,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
              transform: 'rotate(3deg)',
            }} />
          </>
        )}
      </div>

      {/* Saturn's rings */}
      {style.rings && (
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: size * 1.7,
          height: size * 0.45,
          transform: 'translate(-50%, -50%) rotateX(70deg)',
          borderRadius: '50%',
          border: isUnlocked
            ? '3px solid rgba(210, 180, 100, 0.5)'
            : '3px solid rgba(100, 100, 100, 0.2)',
          boxShadow: isUnlocked
            ? `0 0 0 ${size * 0.06}px rgba(210, 180, 100, 0.15), 0 0 0 ${size * 0.12}px rgba(180, 150, 80, 0.1)`
            : 'none',
          pointerEvents: 'none',
          zIndex: 2,
        }} />
      )}

      {/* Completion glow ring */}
      {isCompleted && (
        <div style={{
          position: 'absolute',
          top: '-6px',
          left: '-6px',
          width: size + 12,
          height: size + 12,
          borderRadius: '50%',
          border: '2px solid rgba(74, 222, 128, 0.5)',
          animation: 'pulse 2s ease-in-out infinite',
          pointerEvents: 'none',
        }} />
      )}
    </div>
  );
}
