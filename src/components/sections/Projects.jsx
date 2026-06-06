import { useRef, useEffect, useState } from 'react';
import WindowFrame from '../ui/WindowFrame';
import { projects } from '../../data/portfolioData';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';

function Projects() {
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
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section className="projects" id="projects" ref={sectionRef}>
      <WindowFrame title="C:\GURNOOR\projects">
        <div className={`projects__content ${isVisible ? 'projects__content--visible' : ''}`}>

          <h2 className="projects__heading">projects.dir</h2>

          <div className="projects__grid">
            {projects.map((project) => (
              <div key={project.id} className="projects__card">

                {/* Top row — name + status badge */}
                <div className="projects__card-header">
                  <h3 className="projects__card-name">{project.name}</h3>
                  {project.status === 'live' ? (
                    <span className="projects__badge projects__badge--live">● live</span>
                  ) : (
                    <span className="projects__badge projects__badge--soon">○ soon</span>
                  )}
                </div>

                {/* Description */}
                <p className="projects__card-desc">{project.description}</p>

                {/* Tech stack */}
                <div className="projects__card-tech">
                  {project.tech.map((t) => (
                    <span key={t} className="projects__tech-tag">{t}</span>
                  ))}
                </div>

                {/* Links — only render if url exists */}
                <div className="projects__card-links">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects__link"
                    >
                      <FaExternalLinkAlt />
                      <span>Visit</span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="projects__link"
                    >
                      <FaGithub />
                      <span>GitHub</span>
                    </a>
                  )}
                  {!project.liveUrl && !project.githubUrl && (
                    <span className="projects__link projects__link--disabled">
                      Coming soon
                    </span>
                  )}
                </div>

              </div>
            ))}
          </div>

        </div>
      </WindowFrame>
    </section>
  );
}

export default Projects;