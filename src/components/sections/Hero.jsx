import { useState, useEffect } from 'react';
import WindowFrame from '../ui/WindowFrame';
import './Hero.css';

const phrases = [
  'Frontend Developer.',
  'Angular Specialist.',
  'React Enthusiast.',
  'UI Craftsman.',
];

function Hero() {
  const [currentPhrase, setCurrentPhrase] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = phrases[currentPhrase];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        // Still typing
        setDisplayed(fullText.slice(0, displayed.length + 1));

        // Finished typing — start deleting after a pause
        if (displayed.length + 1 === fullText.length) {
          setTimeout(() => setIsDeleting(true), 1200);
        }
      } else {
        // Deleting
        setDisplayed(fullText.slice(0, displayed.length - 1));

        // Finished deleting — move to next phrase
        if (displayed.length - 1 === 0) {
          setIsDeleting(false);
          setCurrentPhrase((prev) => (prev + 1) % phrases.length);
        }
      }
    }, isDeleting ? 60 : 100);

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, currentPhrase]);

  return (
    <section className="hero" id="hero">
      <h1 className="hero__title">PORTFOLIO</h1>

      <WindowFrame title="C:\GURNOOR\home">
        <div className="hero__content">
          <p className="hero__greeting">hi, i'm</p>
          <h2 className="hero__name">Gurnoor Singh</h2>
          <p className="hero__role">
            {displayed}
            <span className="hero__cursor">|</span>
          </p>
          <p className="hero__quote">
            "Building interfaces that feel as good as they look."
          </p>
        </div>
      </WindowFrame>
    </section>
  );
}

export default Hero;