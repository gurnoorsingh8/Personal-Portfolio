import { useRef, useEffect, useState } from 'react';
import WindowFrame from '../ui/WindowFrame';
import { experience } from '../../data/portfolioData';
import './Experience.css';

function Experience() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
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
    <section className="experience" id="experience" ref={sectionRef}>
      <WindowFrame title="C:\GURNOOR\experience">
        <div className={`experience__content ${isVisible ? 'experience__content--visible' : ''}`}>

          <h2 className="experience__heading">work_experience.log</h2>

          <div className="experience__timeline">
            {experience.map((item) => (
              <div key={item.id} className="experience__entry">

                <div className="experience__dot" />

                <div className="experience__header">
                  <div className="experience__header-left">
                    <h3 className="experience__role">{item.role}</h3>
                    <p className="experience__company">{item.company}</p>
                  </div>
                  <span className="experience__duration">{item.duration}</span>
                </div>

                <ul className="experience__list">
                  {item.description.map((point, index) => (
                    <li key={index} className="experience__list-item">
                      {point}
                    </li>
                  ))}
                </ul>

              </div>
            ))}
          </div>

        </div>
      </WindowFrame>
    </section>
  );
}

export default Experience;