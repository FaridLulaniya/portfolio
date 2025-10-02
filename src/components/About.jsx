import { useEffect, useState, useRef } from 'react';

function About() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id="about" className="about-section" ref={sectionRef}>
      <div className="container">
        <div className={`section-title ${visible ? 'animate-fade-in' : ''}`}>
          <h2>About Me</h2>
          <div className="title-divider"></div>
        </div>

        <div className="row align-items-center">
          <div className={`col-lg-6 ${visible ? 'animate-slide-left' : ''}`}>
            <div className="about-image">
              <div className="image-placeholder">
                <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="100" cy="100" r="80" fill="#007bff" opacity="0.1"/>
                  <text x="100" y="115" textAnchor="middle" fontSize="60" fill="#007bff" fontWeight="bold">FL</text>
                </svg>
              </div>
            </div>
          </div>

          <div className={`col-lg-6 ${visible ? 'animate-slide-right' : ''}`}>
            <div className="about-content">

              <h3>Full Stack Developer</h3>
              <p>
                I'm a passionate Full Stack Developer with expertise in building modern,
                responsive web applications. With a strong foundation in both frontend and
                backend technologies, I create seamless user experiences and robust server-side solutions.
              </p>
              <p>
                My approach to development is centered around clean code, best practices,
                and continuous learning. I thrive on solving complex problems and turning
                ideas into reality through code.
              </p>

              <div className="about-info">
                <div className="info-item">
                  <strong>Name:</strong>
                  <span>Farid Lulaniya</span>
                </div>
                <div className="info-item">
                  <strong>Role:</strong>
                  <span>Full Stack Developer</span>
                </div>
                <div className="info-item">
                  <strong>Experience:</strong>
                  <span>Building Modern Web Apps</span>
                </div>
                <div className="info-item">
                  <strong>Location:</strong>
                  <span>Amareli - 365601, Gujarat.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;