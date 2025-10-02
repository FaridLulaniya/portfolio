function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4 mb-lg-0">
            <h4 className="footer-title">Farid Lulaniya</h4>
            <p className="footer-description">
              Full Stack Developer passionate about creating elegant solutions
              and building exceptional web experiences.
            </p>
          </div>

          <div className="col-lg-4 mb-4 mb-lg-0">
            <h5 className="footer-heading">Quick Links</h5>
            <ul className="footer-links">
              <li><a href="#home" onClick={(e) => { e.preventDefault(); document.getElementById('home').scrollIntoView({ behavior: 'smooth' }); }}>Home</a></li>
              <li><a href="#about" onClick={(e) => { e.preventDefault(); document.getElementById('about').scrollIntoView({ behavior: 'smooth' }); }}>About</a></li>
              <li><a href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services').scrollIntoView({ behavior: 'smooth' }); }}>Services</a></li>
              <li><a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects').scrollIntoView({ behavior: 'smooth' }); }}>Projects</a></li>
            </ul>
          </div>

          <div className="col-lg-4">
            <h5 className="footer-heading">Connect</h5>
            <div className="footer-social">
              <a href="#" className="footer-social-link">GitHub</a>
              <a href="#" className="footer-social-link">LinkedIn</a>
              <a href="#" className="footer-social-link">Twitter</a>
              <a href="#" className="footer-social-link">Email</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Farid Lulaniya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;