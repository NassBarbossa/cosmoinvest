import { planets } from '../data/planets';
import Planet from '../components/Planet';

export default function SolarMap({ progress, onSelectPlanet }) {
  const completedCount = Object.keys(progress).filter(k => progress[k]?.completed).length;

  return (
    <div style={{
      minHeight: '100vh',
      position: 'relative',
      zIndex: 1,
      padding: '2rem 1rem',
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <h2 style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 'clamp(1.2rem, 4vw, 2rem)',
          background: 'linear-gradient(135deg, var(--nebula-purple), var(--nebula-blue))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          Carte du Système Solaire
        </h2>
        <div style={{
          margin: '1rem auto',
          maxWidth: '400px',
          background: 'var(--space-light)',
          borderRadius: '20px',
          height: '12px',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: `${(completedCount / planets.length) * 100}%`,
            background: 'linear-gradient(90deg, var(--nebula-purple), var(--nebula-blue))',
            borderRadius: '20px',
            transition: 'width 0.5s ease',
          }} />
        </div>
        <p style={{ opacity: 0.6, fontSize: '0.9rem' }}>
          {completedCount}/{planets.length} planètes explorées
        </p>
      </div>

      {/* Desktop: Visual map with SVG paths */}
      <div className="solar-map-visual" style={{
        position: 'relative',
        maxWidth: '900px',
        margin: '0 auto',
        minHeight: '500px',
      }}>
        <svg style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
        }} viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pathGlow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(167, 139, 250, 0.6)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0.6)" />
            </linearGradient>
          </defs>
          {planets.slice(0, -1).map((planet, i) => {
            const next = planets[i + 1];
            const completed = progress[planet.id]?.completed;
            return (
              <line
                key={i}
                x1={planet.position.x}
                y1={planet.position.y}
                x2={next.position.x}
                y2={next.position.y}
                stroke={completed ? 'url(#pathGlow)' : 'rgba(240, 240, 255, 0.08)'}
                strokeWidth={completed ? '0.4' : '0.25'}
                strokeDasharray={completed ? 'none' : '1,1'}
              />
            );
          })}
        </svg>

        {planets.map((planet, index) => {
          const isUnlocked = index === 0 || progress[planets[index - 1].id]?.completed;
          const isCompleted = progress[planet.id]?.completed;
          const stars = progress[planet.id]?.stars || 0;
          const planetSize = planet.id === 'jupiter' ? 110 : planet.id === 'saturne' ? 95 : planet.id === 'neptune' ? 90 : planet.id === 'vibecoding' ? 100 : planet.id === 'techcode' ? 85 : 80;

          return (
            <button
              key={planet.id}
              onClick={() => isUnlocked && onSelectPlanet(planet)}
              disabled={!isUnlocked}
              style={{
                position: 'absolute',
                left: `${planet.position.x}%`,
                top: `${planet.position.y}%`,
                transform: 'translate(-50%, -50%)',
                background: 'none',
                border: 'none',
                cursor: isUnlocked ? 'pointer' : 'not-allowed',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.4rem',
                zIndex: 1,
                transition: 'transform 0.3s ease',
                animation: isUnlocked && !isCompleted ? 'float 4s ease-in-out infinite' : 'none',
                animationDelay: `${index * 0.5}s`,
              }}
              onMouseEnter={e => {
                if (isUnlocked) e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1.15)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = 'translate(-50%, -50%) scale(1)';
              }}
            >
              <Planet
                planetId={planet.id}
                size={planetSize}
                isCompleted={isCompleted}
                isUnlocked={isUnlocked}
              />

              {isCompleted && (
                <span style={{ fontSize: '0.7rem' }}>
                  {'⭐'.repeat(stars)}
                </span>
              )}

              <span style={{
                fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)',
                fontWeight: 600,
                color: isUnlocked ? 'var(--star-white)' : 'rgba(240,240,255,0.3)',
                textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                marginTop: '2px',
              }}>
                {isUnlocked ? planet.name : '🔒'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Planet details list (always visible, primary on mobile) */}
      <div style={{
        maxWidth: '700px',
        margin: '2rem auto 0',
        display: 'grid',
        gap: '0.8rem',
      }}>
        {planets.map((planet, index) => {
          const isUnlocked = index === 0 || progress[planets[index - 1].id]?.completed;
          const isCompleted = progress[planet.id]?.completed;

          return (
            <button key={planet.id} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              background: isCompleted ? `${planet.color}15` : 'var(--space-mid)',
              border: `1px solid ${isCompleted ? planet.color + '44' : 'rgba(240,240,255,0.08)'}`,
              borderRadius: '16px',
              padding: '0.8rem 1.2rem',
              opacity: isUnlocked ? 1 : 0.4,
              cursor: isUnlocked ? 'pointer' : 'default',
              transition: 'all 0.3s',
              width: '100%',
              textAlign: 'left',
              color: 'var(--star-white)',
              minHeight: '60px',
            }}
            onClick={() => isUnlocked && onSelectPlanet(planet)}
            disabled={!isUnlocked}
            >
              <div style={{ flexShrink: 0 }}>
                <Planet
                  planetId={planet.id}
                  size={40}
                  isCompleted={isCompleted}
                  isUnlocked={isUnlocked}
                />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>
                  {planet.name} — {planet.title}
                </div>
                <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>
                  {isCompleted ? `✅ Badge: ${planet.badge}` : planet.type === 'quiz' ? 'Quiz' : 'Simulation'}
                </div>
              </div>
              {isCompleted && (
                <span style={{ fontSize: '0.8rem', flexShrink: 0 }}>
                  {'⭐'.repeat(progress[planet.id]?.stars || 0)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
