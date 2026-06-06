import { useRef, useEffect, useState } from 'react';
import WindowFrame from '../ui/WindowFrame';
import { about } from '../../data/portfolioData';
import photo from '../../assets/photo2.jpg';
import './About.css';

function About() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // stop watching once visible
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="about" id="about" ref={sectionRef}>
      <WindowFrame title="C:\GURNOOR\about">
        <div className={`about__content ${isVisible ? 'about__content--visible' : ''}`}>

          <div className="about__photo-col">
            <div className="about__photo-wrapper">
              <img src={photo} alt="Gurnoor Singh" className="about__photo" />
            </div>
            <p className="about__name">{about.name}</p>
            <p className="about__role">{about.role}</p>
            <p className="about__company">{about.company}</p>
          </div>

          <div className="about__text-col">
            <h2 className="about__heading">about_me.txt</h2>
            {about.bio.map((paragraph, index) => (
              <p key={index} className="about__bio">
                {paragraph}
              </p>
            ))}
            <div className="about__edu">
              <span className="about__edu-label">education //</span>
              <span className="about__edu-value">{about.education}</span>
            </div>
          </div>

        </div>
      </WindowFrame>
    </section>
  );
}

export default About;