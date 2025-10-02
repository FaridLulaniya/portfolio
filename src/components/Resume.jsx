import { useEffect, useState, useRef } from 'react';

function Resume() {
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

  const education = [
    {
      degree: '12th Passed',
      institution: 'K.B. Zalawadiya High School',
      period: '2024',
      description: 'Completed higher secondary education with a focus on Commerce and mathematics.'
    },
    {
      degree: 'Bachelor of Computer Applications. (BCA)',
      institution: 'Swarrnim Startup and Innovations University - Gandhinagar',
      period: '2025 - Present',
      description: 'Currently pursuing a Bachelor of Computer Applications with a focus on software development, web technologies, and database management.'
    }
  ];

  const experience = [
    {
      position: 'Full Stack Developer',
      company: 'Red and White  Multimedia Education',
      period: '2024 - Present',
      description: 'Training as a Full Stack Developer, working on various web development projects using modern technologies and frameworks.'
    },
  ];

  return (
    <section id="resume" className="resume-section" ref={sectionRef}>
      <div className="container">
        <div className={`section-title ${visible ? 'animate-fade-in' : ''}`}>
          <h2>Resume</h2>
          <div className="title-divider"></div>
          <p>My education and experience</p>
        </div>

        <div className="row">
          <div className="col-lg-6">
            <div className={`resume-column ${visible ? 'animate-slide-left' : ''}`}>
              <h3 className="resume-column-title">
                <span className="icon">🎓</span>
                Education
              </h3>
              {education.map((item, index) => (
                <div key={index} className="resume-item">
                  <h4>{item.degree}</h4>
                  <h5>{item.institution}</h5>
                  <span className="period">{item.period}</span>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-lg-6">
            <div className={`resume-column ${visible ? 'animate-slide-right' : ''}`}>
              <h3 className="resume-column-title">
                <span className="icon">💼</span>
                Experience
              </h3>
              {experience.map((item, index) => (
                <div key={index} className="resume-item">
                  <h4>{item.position}</h4>
                  <h5>{item.company}</h5>
                  <span className="period">{item.period}</span>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-5">
          <a href="/Farid_Lulaniya_Resume.pdf" download className="btn btn-primary btn-lg">
            Download Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}

export default Resume;