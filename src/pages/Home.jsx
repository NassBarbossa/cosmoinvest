import { useState } from 'react';
import { planets } from '../data/planets';
import Planet from '../components/Planet';

const features = [
  {
    emoji: '🪐',
    title: '7 planètes à explorer',
    desc: "Investissement, risque, tech et vibecoding — un parcours complet",
  },
  {
    emoji: '🎮',
    title: 'Apprendre en jouant',
    desc: "Quiz interactifs et simulations d'investissement",
  },
  {
    emoji: '🚀',
    title: 'Préparer le futur',
    desc: "Les compétences qui feront la différence demain",
  },
];

export default function Home({ onStart, playerCount }) {
  const [launching, setLaunching] = useState(false);

  const handleLaunch = () => {
    setLaunching(true);
    setTimeout(() => onStart(), 800);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      padding: '2rem 1.5rem',
      position: 'relative',
      zIndex: 1,
    }}>
      {/* Hero Section */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        gap: '1rem',
      }}>
        <div style={{
          fontSize: 'clamp(3rem, 8vw, 5rem)',
          animation: 'float 3s ease-in-out infinite',
          display: 'inline-block',
          filter: 'drop-shadow(0 0 30px rgba(251, 146, 60, 0.5))',
          transition: 'transform 0.8s ease-in',
          transform: launching ? 'translateY(-120vh) scale(0.5)' : 'none',
        }}>
          🚀
        </div>

        <h1 style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 'clamp(2.2rem, 7vw, 4.5rem)',
          fontWeight: 700,
          background: 'linear-gradient(135deg, var(--nebula-purple), var(--nebula-blue), var(--nebula-pink))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          letterSpacing: '-1px',
          margin: 0,
          lineHeight: 1.1,
        }}>
          CosmoInvest
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
          color: 'rgba(240, 240, 255, 0.8)',
          maxWidth: '600px',
          margin: '0.5rem auto 0',
          lineHeight: 1.6,
          fontWeight: 500,
        }}>
          Votre enfant explore l'univers de l'investissement et de la tech
          à travers une aventure spatiale éducative
        </p>

        <div style={{
          display: 'flex',
          gap: '0.5rem',
          margin: '0.5rem 0',
          opacity: 0.6,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {['7', '8', '9', '10', '11', '12'].map(age => (
            <span key={age} style={{
              background: 'var(--space-light)',
              padding: '0.3rem 0.6rem',
              borderRadius: '20px',
              fontSize: '0.8rem',
            }}>
              {age} ans
            </span>
          ))}
        </div>

        <button
          onClick={handleLaunch}
          disabled={launching}
          style={{
            background: 'linear-gradient(135deg, var(--nebula-purple), var(--nebula-blue))',
            color: 'white',
            fontSize: 'clamp(1.2rem, 3vw, 1.5rem)',
            fontWeight: 700,
            padding: '1.1rem 3.5rem',
            borderRadius: '50px',
            animation: 'glow 2s ease-in-out infinite',
            transition: 'all 0.3s',
            opacity: launching ? 0 : 1,
            marginTop: '0.5rem',
            cursor: 'pointer',
            border: 'none',
          }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        >
          Commencer l'aventure
        </button>

        {playerCount > 0 && (
          <p style={{
            fontSize: '0.9rem',
            color: 'rgba(240, 240, 255, 0.5)',
            marginTop: '0.5rem',
          }}>
            {playerCount.toLocaleString('fr-FR')} explorateurs ont déjà décollé
          </p>
        )}
      </div>

      {/* Features Section */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '1.5rem',
        maxWidth: '900px',
        width: '100%',
        margin: '2rem auto 4rem',
      }}>
        {features.map((f, i) => (
          <div key={i} style={{
            background: 'var(--space-mid)',
            border: '1px solid rgba(240, 240, 255, 0.08)',
            borderRadius: '20px',
            padding: '2rem 1.5rem',
            textAlign: 'center',
            transition: 'transform 0.3s, border-color 0.3s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.borderColor = 'rgba(167, 139, 250, 0.3)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.borderColor = 'rgba(240, 240, 255, 0.08)';
          }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>{f.emoji}</div>
            <h3 style={{
              fontSize: '1.1rem',
              fontWeight: 700,
              marginBottom: '0.5rem',
              color: 'var(--star-white)',
            }}>{f.title}</h3>
            <p style={{
              fontSize: '0.9rem',
              color: 'rgba(240, 240, 255, 0.6)',
              lineHeight: 1.5,
              margin: 0,
            }}>{f.desc}</p>
          </div>
        ))}
      </div>

      {/* Planet Preview Section */}
      <div style={{
        maxWidth: '900px',
        width: '100%',
        margin: '0 auto 4rem',
        textAlign: 'center',
      }}>
        <h2 style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 'clamp(1.3rem, 3vw, 1.8rem)',
          background: 'linear-gradient(135deg, var(--nebula-purple), var(--nebula-blue))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '2rem',
        }}>
          7 planètes à conquérir
        </h2>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '1.5rem',
        }}>
          {planets.map((planet) => (
            <div key={planet.id} style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              opacity: 0.7,
            }}>
              <Planet planetId={planet.id} size={50} isCompleted={false} isUnlocked={true} />
              <span style={{
                fontSize: '0.75rem',
                color: 'rgba(240, 240, 255, 0.5)',
                fontWeight: 600,
              }}>{planet.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Trust badges */}
      <div style={{
        display: 'flex',
        gap: '2rem',
        flexWrap: 'wrap',
        justifyContent: 'center',
        opacity: 0.5,
        marginBottom: '3rem',
        fontSize: '0.8rem',
        color: 'rgba(240, 240, 255, 0.6)',
      }}>
        <span>🔒 Conforme RGPD</span>
        <span>🆓 100% gratuit</span>
        <span>👨‍👩‍👧‍👦 Pour les 7-12 ans</span>
        <span>🇫🇷 En français</span>
      </div>
    </div>
  );
}
