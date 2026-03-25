import { useState } from 'react';

const rocketStyle = {
  fontSize: '5rem',
  animation: 'float 3s ease-in-out infinite',
  display: 'inline-block',
  filter: 'drop-shadow(0 0 30px rgba(251, 146, 60, 0.5))',
};

export default function Home({ onStart }) {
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
      justifyContent: 'center',
      minHeight: '100vh',
      textAlign: 'center',
      padding: '2rem',
      position: 'relative',
      zIndex: 1,
    }}>
      <div style={{
        ...rocketStyle,
        transition: 'transform 0.8s ease-in',
        transform: launching ? 'translateY(-120vh) scale(0.5)' : 'none',
      }}>
        🚀
      </div>

      <h1 style={{
        fontFamily: "'Space Mono', monospace",
        fontSize: 'clamp(2rem, 6vw, 4rem)',
        fontWeight: 700,
        background: 'linear-gradient(135deg, var(--nebula-purple), var(--nebula-blue), var(--nebula-pink))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginTop: '1.5rem',
        letterSpacing: '-1px',
      }}>
        CosmoInvest
      </h1>

      <p style={{
        fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
        color: 'rgba(240, 240, 255, 0.7)',
        maxWidth: '500px',
        margin: '1rem auto 2.5rem',
        lineHeight: 1.6,
      }}>
        Pars à l'aventure dans l'espace et apprends à investir
        en explorant 5 planètes extraordinaires !
      </p>

      <div style={{
        display: 'flex',
        gap: '0.5rem',
        marginBottom: '2rem',
        opacity: 0.5,
      }}>
        {['7', '8', '9', '10', '11', '12'].map(age => (
          <span key={age} style={{
            background: 'var(--space-light)',
            padding: '0.3rem 0.6rem',
            borderRadius: '20px',
            fontSize: '0.85rem',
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
          fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
          fontWeight: 600,
          padding: '1rem 3rem',
          borderRadius: '50px',
          animation: 'glow 2s ease-in-out infinite',
          transition: 'transform 0.2s',
          opacity: launching ? 0 : 1,
        }}
        onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
        onMouseLeave={e => e.target.style.transform = 'scale(1)'}
      >
        Décoller ! 🌟
      </button>
    </div>
  );
}
