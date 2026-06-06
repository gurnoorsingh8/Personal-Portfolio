import { useRef, useEffect, useState } from 'react';
import WindowFrame from '../ui/WindowFrame';
import { skills } from '../../data/portfolioData';
import './Skills.css';

function Skills() {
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
    <section className="skills" id="skills" ref={sectionRef}>
      <WindowFrame title="C:\GURNOOR\skills">
        <div className={`skills__content ${isVisible ? 'skills__content--visible' : ''}`}>

          <h2 className="skills__heading">skills.exe</h2>

          <div className="skills__grid">
            {skills.map((group) => (
              <div key={group.category} className="skills__group">

                <h3 className="skills__category">{group.category}</h3>

                <div className="skills__badges">
                  {group.items.map((item) => (
                    <span key={item} className="skills__badge">
                      {item}
                    </span>
                  ))}
                </div>

              </div>
            ))}
          </div>

        </div>
      </WindowFrame>
    </section>
  );
}

export default Skills;