import { useState } from 'react';
import { playSuccess, playError } from '../utils/sounds';

export default function QuizPlanet({ planet, onComplete, onBack }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = planet.questions[currentQ];

  const handleAnswer = (index) => {
    if (showResult) return;
    setSelected(index);
    setShowResult(true);
    if (index === question.correct) {
      setScore(s => s + 1);
      playSuccess();
    } else {
      playError();
    }
  };

  const handleNext = () => {
    if (currentQ + 1 < planet.questions.length) {
      setCurrentQ(c => c + 1);
      setSelected(null);
      setShowResult(false);
    } else {
      setFinished(true);
    }
  };

  const stars = score === planet.questions.length ? 3 : score >= planet.questions.length * 0.6 ? 2 : score >= 1 ? 1 : 0;

  if (finished) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
      }}>
        <div style={{
          fontSize: '5rem',
          animation: 'badgeReveal 1s ease-out',
          marginBottom: '1rem',
        }}>
          {planet.badgeEmoji}
        </div>

        <h2 style={{
          fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
          fontWeight: 700,
          marginBottom: '0.5rem',
        }}>
          Badge débloqué !
        </h2>

        <div style={{
          background: `${planet.color}22`,
          border: `2px solid ${planet.color}`,
          borderRadius: '20px',
          padding: '1.5rem 2.5rem',
          marginBottom: '1.5rem',
        }}>
          <div style={{ fontSize: '1.3rem', fontWeight: 600, color: planet.color }}>
            {planet.badge}
          </div>
          <div style={{ fontSize: '0.95rem', opacity: 0.7, marginTop: '0.3rem' }}>
            {planet.badgeDesc}
          </div>
        </div>

        <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
          {'⭐'.repeat(stars)}{'☆'.repeat(3 - stars)}
        </div>
        <p style={{ opacity: 0.7, marginBottom: '2rem' }}>
          {score}/{planet.questions.length} bonnes réponses
        </p>

        <button
          onClick={() => onComplete(stars)}
          style={{
            background: `linear-gradient(135deg, ${planet.color}, ${planet.color}cc)`,
            color: 'white',
            fontSize: '1.1rem',
            fontWeight: 600,
            padding: '0.8rem 2.5rem',
            borderRadius: '50px',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.target.style.transform = 'scale(1)'}
        >
          Continuer l'aventure 🚀
        </button>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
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

      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.8rem',
        marginBottom: '0.5rem',
      }}>
        <div style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          background: `linear-gradient(135deg, ${planet.color}, ${planet.color}88)`,
        }} />
        <h2 style={{ fontSize: 'clamp(1.1rem, 3vw, 1.6rem)', fontWeight: 600 }}>
          {planet.name} — {planet.title}
        </h2>
      </div>

      {/* Progress dots */}
      <div style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0 2rem' }}>
        {planet.questions.map((_, i) => (
          <div key={i} style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: i < currentQ ? 'var(--success-green)'
              : i === currentQ ? planet.color
              : 'var(--space-light)',
            transition: 'all 0.3s',
          }} />
        ))}
      </div>

      <div style={{
        background: 'var(--space-mid)',
        border: '1px solid rgba(240,240,255,0.1)',
        borderRadius: '24px',
        padding: 'clamp(1.5rem, 4vw, 2.5rem)',
        maxWidth: '600px',
        width: '100%',
        animation: 'slideUp 0.4s ease-out',
      }}>
        <p style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
          fontWeight: 500,
          marginBottom: '1.5rem',
          lineHeight: 1.5,
        }}>
          {question.question}
        </p>

        <div style={{ display: 'grid', gap: '0.7rem' }}>
          {question.options.map((option, i) => {
            let bg = 'var(--space-light)';
            let borderColor = 'transparent';
            if (showResult) {
              if (i === question.correct) {
                bg = 'rgba(74, 222, 128, 0.15)';
                borderColor = 'var(--success-green)';
              } else if (i === selected && i !== question.correct) {
                bg = 'rgba(239, 68, 68, 0.15)';
                borderColor = 'var(--danger-red)';
              }
            } else if (i === selected) {
              borderColor = planet.color;
            }

            return (
              <button
                key={i}
                onClick={() => handleAnswer(i)}
                style={{
                  background: bg,
                  border: `2px solid ${borderColor}`,
                  color: 'var(--star-white)',
                  padding: '0.9rem 1.2rem',
                  borderRadius: '14px',
                  fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                  cursor: showResult ? 'default' : 'pointer',
                }}
                onMouseEnter={e => {
                  if (!showResult) e.target.style.background = `${planet.color}22`;
                }}
                onMouseLeave={e => {
                  if (!showResult) e.target.style.background = bg;
                }}
              >
                {option}
              </button>
            );
          })}
        </div>

        {showResult && (
          <div style={{
            marginTop: '1.2rem',
            padding: '1rem',
            background: selected === question.correct
              ? 'rgba(74, 222, 128, 0.1)'
              : 'rgba(239, 68, 68, 0.1)',
            borderRadius: '14px',
            animation: 'slideUp 0.3s ease-out',
          }}>
            <p style={{
              fontWeight: 600,
              color: selected === question.correct ? 'var(--success-green)' : 'var(--danger-red)',
              marginBottom: '0.3rem',
            }}>
              {selected === question.correct ? '✅ Bravo !' : '❌ Pas tout à fait...'}
            </p>
            <p style={{ fontSize: '0.9rem', opacity: 0.8, lineHeight: 1.5 }}>
              {question.explanation}
            </p>
          </div>
        )}

        {showResult && (
          <button
            onClick={handleNext}
            style={{
              marginTop: '1.2rem',
              background: `linear-gradient(135deg, ${planet.color}, ${planet.color}cc)`,
              color: 'white',
              fontSize: '1rem',
              fontWeight: 600,
              padding: '0.7rem 2rem',
              borderRadius: '50px',
              width: '100%',
              transition: 'transform 0.2s',
            }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.02)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'}
          >
            {currentQ + 1 < planet.questions.length ? 'Question suivante →' : 'Voir mon résultat 🎉'}
          </button>
        )}
      </div>
    </div>
  );
}
