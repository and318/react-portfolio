import React, { useState } from 'react';
import { Link } from 'react-scroll';

const Navbar: React.FC = () => {
  const [isNavCollapsed, setIsNavCollapsed] = useState(true); // State for collapsing the navbar

  const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed); // Toggle function

  const menuItems = [
    { to: 'page-welcome', label: 'Inicio' },
    { to: 'page-profile', label: 'Perfil' },
    { to: 'page-skills', label: 'Habilidades' },
    { to: 'page-education', label: 'Educación' },
    { to: 'page-experience', label: 'Experiencia' },
    { to: 'page-portfolio', label: 'Portafolio' },
    { to: 'page-contact', label: 'Contacto' },
  ];

  return (
    <div className="navbar navbar-default navbar-static-top" role="navigation">
      <div className="container">
        <div className="navbar-header">
          {/* Brand/Logo can go here if needed */}
          <button
            type="button"
            className="navbar-toggle collapsed"
            onClick={handleNavCollapse} // Add onClick handler
            aria-expanded={!isNavCollapsed ? "true" : "false"} // ARIA attribute
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
            <span className="icon-bar"></span>
          </button>
        </div>
        <div
          className={`${isNavCollapsed ? 'collapse' : ''} navbar-collapse`} // Conditionally apply 'collapse' class
        >
          <ul className="nav navbar-nav" id="main-menu">
            {menuItems.map(item => (
              <li key={item.to}>
                <Link
                  activeClass="active"
                  to={item.to}
                  spy={true}
                  smooth={true}
                  offset={-70}
                  duration={500}
                  onClick={() => setIsNavCollapsed(true)} // Collapse nav on link click
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;