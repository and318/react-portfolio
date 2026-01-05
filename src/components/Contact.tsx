import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faTwitter, faFacebook, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const Contact: React.FC = () => {
  return (
    <section id="page-contact" className="page-contact">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title"><span>Contacto</span></h2>
          <div className="spacer"></div>
          <p className="section-subtitle">Puedes contactarme de las siguientes formas: </p>
        </header>
        <div className="row">
          <div className="col-sm-4 col-sm-offset-4 line contact-info">
            <p className="phone"><FontAwesomeIcon icon={faPhone} /> <a href="tel:+56995941389">+56 9 9594 13 89</a></p>
            <p><FontAwesomeIcon icon={faEnvelope} /> <a href="mailto:hola@and318.com">hola@and318.com</a></p>

            <div className="social-icons">
              <a href="https://twitter.com/and318" target="_blank" rel="noopener noreferrer" className="btn btn-round btn-clear btn-twitter"><FontAwesomeIcon icon={faTwitter} /></a>
              <a href="https://www.facebook.com/and318" target="_blank" rel="noopener noreferrer" className="btn btn-round btn-clear btn-facebook"><FontAwesomeIcon icon={faFacebook} /></a>
              <a href="http://instagram.com/and318" target="_blank" rel="noopener noreferrer" className="btn btn-round btn-clear btn-instagram"><FontAwesomeIcon icon={faInstagram} /></a>
              <a href="http://www.linkedin.com/pub/andr%C3%A9s-saavedra/23/565/393" target="_blank" rel="noopener noreferrer" className="btn btn-round btn-clear btn-linkedin"><FontAwesomeIcon icon={faLinkedin} /></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;