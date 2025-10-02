import { useEffect, useState, useRef } from 'react';

function Contact() {
  const [visible, setVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email',
      value: 'faridlulaniya@gmail.com'
    },
    {
      icon: '📱',
      title: 'Phone',
      value: '+91  99241 36133'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'Amreli - 365601, Gujarat.'
    }
  ];

  return (
    <section id="contact" className="contact-section" ref={sectionRef}>
      <div className="container">
        <div className={`section-title ${visible ? 'animate-fade-in' : ''}`}>
          <h2>Contact Me</h2>
          <div className="title-divider"></div>
          <p>Let's work together on your next project</p>
        </div>

        <div className="row">
          <div className="col-lg-4 mb-4">
            <div className={`contact-info ${visible ? 'animate-slide-left' : ''}`}>
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-info-item">
                  <div className="contact-icon">{info.icon}</div>
                  <div className="contact-details">
                    <h5>{info.title}</h5>
                    <p>{info.value}</p>
                  </div>
                </div>
              ))}

              <div className="social-links">
                <h5>Follow Me</h5>
                <div className="social-icons">
                  <a href="https://github.com/FaridLulaniya" target='_blank' className="social-icon">GitHub</a>
                  <a href="https://www.linkedin.com/in/farid-lulaniya-2a5b11302/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3B0NoqzrPtTfK%2F%2Bp4qgJJ%2BZA%3D%3D" target='_blank' className="social-icon">LinkedIn</a>
                  
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-8">
            <div className={`contact-form ${visible ? 'animate-slide-right' : ''}`}>
              {submitted && (
                <div className="alert alert-success" role="alert">
                  Thank you! Your message has been sent successfully.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="col-md-6 mb-3">
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Your Email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <textarea
                    className="form-control"
                    rows="5"
                    placeholder="Your Message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-lg w-100">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;