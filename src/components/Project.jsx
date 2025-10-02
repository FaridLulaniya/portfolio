import { useEffect, useState, useRef } from 'react';

function Project() {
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

  const projects = [
    {
      title: 'Red Store E-commerce',
      description: 'A full-featured online shopping platform with payment integration, user authentication, and admin dashboard.',
      technologies: ['React', 'Node.js', 'MongoDB'],
      image: '🛒'
    },,
    {
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for social media management with data visualization and scheduling features.',
      technologies: ['React', 'REST APIs', 'Bootstrap'],
      image: '📊'
    },
    {
      title: 'Blog Platform',
      description: 'Modern blogging platform with markdown support, commenting system, and content management.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Redux'],
      image: '📝'
    },
    {
      title: 'Weather Application',
      description: 'Real-time weather app with location detection, forecasts, and interactive maps.',
      technologies: ['React', 'Weather API', 'CSS3'],
      image: '🌤️'
    },
  ];

  return (
    <section id="projects" className="projects-section" ref={sectionRef}>
      <div className="container">
        <div className={`section-title ${visible ? 'animate-fade-in' : ''}`}>
          <h2>Projects</h2>
          <div className="title-divider"></div>
          <p>Some of my recent work</p>
        </div>

        <div className="row">
          {projects.map((project, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-4">
              <div className={`project-card ${visible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="project-image">
                  <span className="project-icon">{project.image}</span>
                </div>
                <div className="project-content">
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;