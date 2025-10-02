import { useEffect, useState, useRef } from 'react';

function Service() {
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

  const services = [
    {
      icon: '💻',
      title: 'Frontend Development',
      description: 'Building responsive and interactive user interfaces with React, JavaScript, and modern CSS frameworks.'
    },
    {
      icon: '⚙️',
      title: 'Backend Development',
      description: 'Creating robust server-side applications with Node.js, Express, and database integration.'
    },
    {
      icon: '📱',
      title: 'Responsive Design',
      description: 'Ensuring seamless experiences across all devices with mobile-first, responsive design principles.'
    },
    {
      icon: '🔧',
      title: 'API Development',
      description: 'Building RESTful APIs and integrating third-party services for enhanced functionality.'
    }
  ];

  return (
    <section id="services" className="services-section" ref={sectionRef}>
      <div className="container">
        <div className={`section-title ${visible ? 'animate-fade-in' : ''}`}>
          <h2>Services</h2>
          <div className="title-divider"></div>
          <p>What I offer to help bring your projects to life</p>
        </div>

        <div className="row">
          {services.map((service, index) => (
            <div key={index} className="col-lg-4 col-md-6 mb-4">
              <div className={`service-card ${visible ? 'animate-fade-in-up' : ''}`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="service-icon">{service.icon}</div>
                <h4>{service.title}</h4>
                <p>{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Service;