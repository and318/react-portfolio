import React from 'react';
import { Link } from 'react-scroll';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faFacebook, faInstagram, faLinkedin } from '@fortawesome/free-brands-svg-icons';

const Welcome: React.FC = () => {
  return (
    <section id="page-welcome" className="page-welcome">
      <div>
        {/* The Vegas background slider is a jQuery plugin.
            This will need to be replaced with a React-compatible library. */}
        <ul className="slider-controls">
          <li><a id="vegas-next" className="next" href="#"></a></li>
          <li><a id="vegas-prev" className="prev" href="#"></a></li>
        </ul>
      </div>
      <div className="container">
        <div className="row">
          <header className="centered">
            <h1>Andrés Saavedra</h1>
            <p>DISEÑADOR FRONT-END</p>
          </header>
          <div className="social-icons">
            <a href="https://twitter.com/and318" target="_blank" rel="noopener noreferrer" className="btn btn-round btn-clear btn-twitter"><FontAwesomeIcon icon={faTwitter} /></a>
            <a href="https://www.facebook.com/and318" target="_blank" rel="noopener noreferrer" className="btn btn-round btn-clear btn-facebook"><FontAwesomeIcon icon={faFacebook} /></a>
            <a href="http://instagram.com/and318" target="_blank" rel="noopener noreferrer" className="btn btn-round btn-clear btn-instagram"><FontAwesomeIcon icon={faInstagram} /></a>
            <a href="http://www.linkedin.com/pub/andr%C3%A9s-saavedra/23/565/393" target="_blank" rel="noopener noreferrer" className="btn btn-round btn-clear btn-linkedin"><FontAwesomeIcon icon={faLinkedin} /></a>
          </div>
          <Link
            to="page-contact"
            spy={true}
            smooth={true}
            duration={500}
            className="btn btn-default hire-me"
          >
            Contáctame
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Welcome;
