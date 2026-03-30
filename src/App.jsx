import { useState } from 'react';
import Stars from './components/Stars';
import { fireConfetti } from './components/Confetti';
import Home from './pages/Home';
import SolarMap from './pages/SolarMap';
import QuizPlanet from './pages/QuizPlanet';
import SimulationPlanet from './pages/SimulationPlanet';
import BadgeWall from './pages/BadgeWall';

function App() {
  const [screen, setScreen] = useState('home');
  const [currentPlanet, setCurrentPlanet] = useState(null);
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('cosmoinvest-progress');
    return saved ? JSON.parse(saved) : {};
  });
  const [showBadges, setShowBadges] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [transitionOut, setTransitionOut] = useState(false);

  const saveProgress = (newProgress) => {
    setProgress(newProgress);
    localStorage.setItem('cosmoinvest-progress', JSON.stringify(newProgress));
  };

  const handleStart = () => {
    setTransitionOut(true);
    setTimeout(() => {
      setScreen('map');
      setTransitionOut(false);
      setTransitioning(true);
      setTimeout(() => setTransitioning(false), 500);
    }, 300);
  };

  const handleSelectPlanet = (planet) => {
    setTransitionOut(true);
    setTimeout(() => {
      setCurrentPlanet(planet);
      setScreen('planet');
      setTransitionOut(false);
      setTransitioning(true);
      setTimeout(() => setTransitioning(false), 500);
    }, 300);
  };

  const handleCompletePlanet = (stars) => {
    const newProgress = {
      ...progress,
      [currentPlanet.id]: { completed: true, stars },
    };
    saveProgress(newProgress);
    fireConfetti();
    setTimeout(() => {
      setTransitionOut(true);
      setTimeout(() => {
        setScreen('map');
        setCurrentPlanet(null);
        setTransitionOut(false);
        setTransitioning(true);
        setTimeout(() => setTransitioning(false), 500);
      }, 300);
    }, 1000);
  };

  const handleBackToMap = () => {
    setTransitionOut(true);
    setTimeout(() => {
      setScreen('map');
      setCurrentPlanet(null);
      setShowBadges(false);
      setTransitionOut(false);
      setTransitioning(true);
      setTimeout(() => setTransitioning(false), 500);
    }, 300);
  };

  const transitionStyle = {
    opacity: transitionOut ? 0 : 1,
    transform: transitionOut ? 'scale(0.95)' : transitioning ? 'scale(1)' : 'scale(1)',
    transition: 'opacity 0.3s ease, transform 0.3s ease',
  };

  return (
    <>
      <Stars />

      <div style={transitionStyle}>
        {screen === 'home' && <Home onStart={handleStart} />}

        {screen === 'map' && !showBadges && (
          <>
            <SolarMap
              progress={progress}
              onSelectPlanet={handleSelectPlanet}
            />
            <div style={{
              position: 'fixed',
              bottom: '1.5rem',
              right: '1.5rem',
              zIndex: 10,
            }}>
              <button
                onClick={() => setShowBadges(true)}
                style={{
                  background: 'linear-gradient(135deg, var(--nebula-purple), var(--saturn-yellow))',
                  color: 'white',
                  fontSize: '1rem',
                  fontWeight: 600,
                  padding: '0.7rem 1.5rem',
                  borderRadius: '50px',
                  transition: 'transform 0.2s',
                  border: 'none',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                onMouseLeave={e => e.target.style.transform = 'scale(1)'}
              >
                Mes Badges
              </button>
            </div>
          </>
        )}

        {screen === 'map' && showBadges && (
          <BadgeWall progress={progress} onBack={() => setShowBadges(false)} />
        )}

        {screen === 'planet' && currentPlanet?.type === 'quiz' && (
          <QuizPlanet
            planet={currentPlanet}
            onComplete={handleCompletePlanet}
            onBack={handleBackToMap}
          />
        )}

        {screen === 'planet' && currentPlanet?.type === 'simulation' && (
          <SimulationPlanet
            planet={currentPlanet}
            onComplete={handleCompletePlanet}
            onBack={handleBackToMap}
          />
        )}
      </div>
    </>
  );
}

export default App;
