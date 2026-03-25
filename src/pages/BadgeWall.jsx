import { planets, ultimateBadge } from '../data/planets';

export default function BadgeWall({ progress, onBack }) {
  const allCompleted = planets.every(p => progress[p.id]?.completed);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '2rem',
      position: 'relative',
      zIndex: 1,
    }}>
      <button
        onClick={onBack}
        style={{
          position: 'absolute',
          top: '1.5rem',
          left: '1.5rem',
          background: 'var(--space-light)',
          color: 'var(--star-white)',
          padding: '0.5rem 1rem',
          borderRadius: '12px',
          fontSize: '0.9rem',
        }}
      >
        ← Carte
      </button>

      <h2 style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 'clamp(1.3rem, 4vw, 2rem)',
        background: 'linear-gradient(135deg, var(--nebula-purple), var(--saturn-yellow))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginTop: '2rem',
        marginBottom: '2rem',
      }}>
        Mes Badges
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1.2rem',
        maxWidth: '700px',
        width: '100%',
        marginBottom: '2rem',
      }}>
        {planets.map(planet => {
          const earned = progress[planet.id]?.completed;
          return (
            <div key={planet.id} style={{
              background: earned ? `${planet.color}15` : 'var(--space-mid)',
              border: `2px solid ${earned ? planet.color : 'rgba(240,240,255,0.08)'}`,
              borderRadius: '20px',
              padding: '1.5rem',
              textAlign: 'center',
              opacity: earned ? 1 : 0.4,
              transition: 'all 0.3s',
            }}>
              <div style={{
                fontSize: '2.5rem',
                marginBottom: '0.5rem',
                filter: earned ? 'none' : 'grayscale(1)',
              }}>
                {planet.badgeEmoji}
              </div>
              <div style={{
                fontWeight: 600,
                fontSize: '1rem',
                color: earned ? planet.color : 'var(--star-white)',
                marginBottom: '0.3rem',
              }}>
                {planet.badge}
              </div>
              <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>
                {earned ? planet.badgeDesc : '???'}
              </div>
              {earned && (
                <div style={{ marginTop: '0.5rem', fontSize: '0.9rem' }}>
                  {'⭐'.repeat(progress[planet.id]?.stars || 0)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Ultimate badge */}
      <div style={{
        background: allCompleted
          ? 'linear-gradient(135deg, rgba(167,139,250,0.2), rgba(250,204,21,0.2))'
          : 'var(--space-mid)',
        border: `2px solid ${allCompleted ? 'var(--saturn-yellow)' : 'rgba(240,240,255,0.08)'}`,
        borderRadius: '24px',
        padding: '2rem',
        textAlign: 'center',
        maxWidth: '400px',
        width: '100%',
        opacity: allCompleted ? 1 : 0.4,
        animation: allCompleted ? 'glow 2s ease-in-out infinite' : 'none',
      }}>
        <div style={{
          fontSize: '3.5rem',
          marginBottom: '0.5rem',
          filter: allCompleted ? 'none' : 'grayscale(1)',
          animation: allCompleted ? 'badgeReveal 1s ease-out' : 'none',
        }}>
          {ultimateBadge.emoji}
        </div>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontWeight: 700,
          fontSize: '1.2rem',
          color: allCompleted ? 'var(--saturn-yellow)' : 'var(--star-white)',
          marginBottom: '0.3rem',
        }}>
          {ultimateBadge.name}
        </div>
        <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>
          {allCompleted ? ultimateBadge.description : 'Complète toutes les planètes pour débloquer !'}
        </div>
      </div>
    </div>
  );
}
