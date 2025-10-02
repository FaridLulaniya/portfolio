import { useEffect, useState } from 'react';

function Home() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    <section id="home" className="home-section">
      <div className="container">
        <div className={`home-content ${visible ? 'animate-fade-in' : ''}`}>
          <h1 className="greeting">Hello, I'm</h1>
          <h2 className="name">Farid Lulaniya</h2>
          <h3 className="title">Full Stack Developer</h3>
          <p className="description">
            Passionate about creating elegant solutions to complex problems.
            Specializing in modern web technologies and building scalable applications.
          </p>
          <div className="home-buttons">
            <a href="#contact" className="btn btn-primary me-3" onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
            }}>
              Get In Touch
            </a>
            <a href="#projects" className="btn btn-outline-light" onClick={(e) => {
              e.preventDefault();
              document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
            }}>
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;