import { useState } from 'react';
import { playSuccess, playError } from '../utils/sounds';

function calculateResult(option) {
  const roll = Math.random();
  if (roll < option.lossChance) {
    const lossFactor = 0.3 + Math.random() * 0.5;
    return -Math.round(option.invest * lossFactor);
  }
  const gain = option.riskLow + Math.random() * (option.riskHigh - option.riskLow);
  return Math.round(option.invest * gain) - option.invest;
}

export default function SimulationPlanet({ planet, onComplete, onBack }) {
  const scenario = planet.scenario;
  const [currentRound, setCurrentRound] = useState(0);
  const [budget, setBudget] = useState(scenario.initialBudget);
  const [history, setHistory] = useState([]);
  const [selectedOption, setSelectedOption] = useState(null);
  const [roundResult, setRoundResult] = useState(null);
  const [finished, setFinished] = useState(false);

  const round = scenario.choices[currentRound];

  const handleChoice = (option, index) => {
    if (roundResult !== null) return;
    setSelectedOption(index);
    const result = calculateResult(option);
    const newBudget = Math.max(0, budget + result);
    setRoundResult({ result, option, newBudget });
    if (result >= 0) {
      playSuccess();
    } else {
      playError();
    }
    setHistory(h => [...h, {
      round: currentRound + 1,
      choice: option.label,
      invested: option.invest,
      result,
      budgetAfter: newBudget,
    }]);
  };

  const handleNext = () => {
    setBudget(roundResult.newBudget);
    if (currentRound + 1 < scenario.rounds) {
      setCurrentRound(r => r + 1);
      setSelectedOption(null);
      setRoundResult(null);
    } else {
      setFinished(true);
    }
  };

  const finalBudget = finished ? roundResult.newBudget : budget;
  const profit = finalBudget - scenario.initialBudget;
  const stars = profit > scenario.initialBudget * 0.3 ? 3
    : profit > 0 ? 2
    : profit === 0 ? 1
    : 1;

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

        <div style={{
          background: 'var(--space-mid)',
          borderRadius: '20px',
          padding: '1.5rem',
          marginBottom: '1.5rem',
          maxWidth: '400px',
          width: '100%',
        }}>
          <div style={{ fontSize: '0.9rem', opacity: 0.6, marginBottom: '0.5rem' }}>
            Résultat final
          </div>
          <div style={{
            fontSize: '2rem',
            fontWeight: 700,
            fontFamily: "'Space Mono', monospace",
            color: profit >= 0 ? 'var(--success-green)' : 'var(--danger-red)',
          }}>
            {finalBudget} 🪙
          </div>
          <div style={{
            fontSize: '0.95rem',
            color: profit >= 0 ? 'var(--success-green)' : 'var(--danger-red)',
          }}>
            {profit >= 0 ? `+${profit}` : profit} pièces ({profit >= 0 ? 'gain' : 'perte'})
          </div>
        </div>

        {/* History */}
        <div style={{
          maxWidth: '400px',
          width: '100%',
          marginBottom: '1.5rem',
        }}>
          {history.map((h, i) => (
            <div key={i} style={{
              display: 'flex',
              justifyContent: 'space-between',
              padding: '0.5rem 0',
              borderBottom: '1px solid rgba(240,240,255,0.08)',
              fontSize: '0.85rem',
            }}>
              <span style={{ opacity: 0.7 }}>Tour {h.round}</span>
              <span style={{
                color: h.result >= 0 ? 'var(--success-green)' : 'var(--danger-red)',
                fontWeight: 600,
              }}>
                {h.result >= 0 ? '+' : ''}{h.result} 🪙
              </span>
            </div>
          ))}
        </div>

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

      {/* Budget display */}
      <div style={{
        position: 'absolute',
        top: '1.5rem',
        right: '1.5rem',
        background: 'var(--space-mid)',
        border: '1px solid rgba(240,240,255,0.1)',
        borderRadius: '16px',
        padding: '0.6rem 1.2rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
      }}>
        <span style={{ fontSize: '1.2rem' }}>🪙</span>
        <span style={{
          fontFamily: "'Space Mono', monospace",
          fontWeight: 700,
          fontSize: '1.1rem',
        }}>
          {budget}
        </span>
      </div>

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

      {/* Round progress */}
      <div style={{ display: 'flex', gap: '0.5rem', margin: '1rem 0 2rem' }}>
        {scenario.choices.map((_, i) => (
          <div key={i} style={{
            width: '12px',
            height: '12px',
            borderRadius: '50%',
            background: i < currentRound ? 'var(--success-green)'
              : i === currentRound ? planet.color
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
        <h3 style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
          fontWeight: 600,
          color: planet.color,
          marginBottom: '0.5rem',
        }}>
          {round.title}
        </h3>

        <p style={{
          fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
          marginBottom: '1.5rem',
          lineHeight: 1.5,
          opacity: 0.85,
        }}>
          {round.description}
        </p>

        <div style={{ display: 'grid', gap: '0.7rem' }}>
          {round.options.map((option, i) => {
            let bg = 'var(--space-light)';
            let borderColor = 'transparent';
            if (roundResult) {
              if (i === selectedOption) {
                bg = roundResult.result >= 0 ? 'rgba(74,222,128,0.15)' : 'rgba(239,68,68,0.15)';
                borderColor = roundResult.result >= 0 ? 'var(--success-green)' : 'var(--danger-red)';
              }
            }

            return (
              <button
                key={i}
                onClick={() => handleChoice(option, i)}
                style={{
                  background: bg,
                  border: `2px solid ${borderColor}`,
                  color: 'var(--star-white)',
                  padding: '0.9rem 1.2rem',
                  borderRadius: '14px',
                  fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                  textAlign: 'left',
                  transition: 'all 0.2s',
                  cursor: roundResult ? 'default' : 'pointer',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
                onMouseEnter={e => {
                  if (!roundResult) e.target.style.background = `${planet.color}22`;
                }}
                onMouseLeave={e => {
                  if (!roundResult) e.target.style.background = bg;
                }}
              >
                <span>{option.label}</span>
                {option.invest > 0 && (
                  <span style={{ opacity: 0.5, fontSize: '0.8rem', marginLeft: '0.5rem' }}>
                    -{option.invest} 🪙
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {roundResult && (
          <div style={{
            marginTop: '1.2rem',
            padding: '1rem',
            background: roundResult.result >= 0
              ? 'rgba(74, 222, 128, 0.1)'
              : 'rgba(239, 68, 68, 0.1)',
            borderRadius: '14px',
            animation: 'slideUp 0.3s ease-out',
            textAlign: 'center',
          }}>
            <div style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              fontFamily: "'Space Mono', monospace",
              color: roundResult.result >= 0 ? 'var(--success-green)' : 'var(--danger-red)',
            }}>
              {roundResult.result >= 0 ? '+' : ''}{roundResult.result} 🪙
            </div>
            <p style={{ fontSize: '0.9rem', opacity: 0.7, marginTop: '0.3rem' }}>
              {roundResult.result >= 0
                ? 'Super investissement !'
                : "Pas de chance cette fois... C'est ça le risque !"}
            </p>
          </div>
        )}

        {roundResult && (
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
            {currentRound + 1 < scenario.rounds ? 'Tour suivant →' : 'Voir mon résultat 🎉'}
          </button>
        )}
      </div>
    </div>
  );
}
