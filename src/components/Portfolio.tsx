import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch } from '@fortawesome/free-solid-svg-icons';

const Portfolio: React.FC = () => {
  // The original site used jQuery plugins for the grid (Isotope) and lightbox (Magnific Popup).
  // This will require React-compatible libraries to replicate the functionality.
  const portfolioItems = [
    { large: '/img/portfolio/large/01.png', small: '/img/portfolio/small/01.png', alt: 'rifa', category: 'web design' },
    { large: '/img/portfolio/large/02.png', small: '/img/portfolio/small/02.png', alt: 'surflockers', category: 'web design branding' },
    { large: '/img/portfolio/large/03.png', small: '/img/portfolio/small/03.png', alt: 'sitrana', category: 'design web branding' },
    { large: '/img/portfolio/large/04.png', small: '/img/portfolio/small/04.png', alt: 'latamticket', category: 'web design' },
    { large: '/img/portfolio/large/05.png', small: '/img/portfolio/small/05.png', alt: 'deemelo', category: 'design' },
    { large: '/img/portfolio/large/06.png', small: '/img/portfolio/small/06.png', alt: 'sgia', category: 'design' },
    { large: '/img/portfolio/large/07.png', small: '/img/portfolio/small/07.png', alt: 'taxhaus', category: 'design branding web' },
    { large: '/img/portfolio/large/08.png', small: '/img/portfolio/small/08.png', alt: 'app', category: 'design' },
    { large: '/img/portfolio/large/09.png', small: '/img/portfolio/small/09.png', alt: 'kliper', category: 'web design' },
    { large: '/img/portfolio/large/10.png', small: '/img/portfolio/small/10.png', alt: 'nunchee', category: 'web design' },
    { large: '/img/portfolio/large/11.png', small: '/img/portfolio/small/11.png', alt: 'marmot', category: 'web design' },
    { large: '/img/portfolio/large/12.png', small: '/img/portfolio/small/12.png', alt: 'fya', category: 'web design' },
    { large: '/img/portfolio/large/13.png', small: '/img/portfolio/small/13.png', alt: 'acid_labs', category: 'web design' },
    { large: '/img/portfolio/large/16.png', small: '/img/portfolio/small/16.png', alt: 'dagoba', category: 'branding design' },
    { large: '/img/portfolio/large/17.png', small: '/img/portfolio/small/17.png', alt: 'endoor', category: 'branding design' },
    { large: '/img/portfolio/large/18.png', small: '/img/portfolio/small/18.png', alt: 'rocketbot', category: 'branding design' },
    { large: '/img/portfolio/large/19.png', small: '/img/portfolio/small/19.png', alt: 'mis_ventas', category: 'design branding' },
    { large: '/img/portfolio/large/20.png', small: '/img/portfolio/small/20.png', alt: 'oui', category: 'design branding' },
    { large: '/img/portfolio/large/21.png', small: '/img/portfolio/small/21.png', alt: 'r2da', category: 'branding design' },
    { large: '/img/portfolio/large/22.png', small: '/img/portfolio/small/22.png', alt: 'pagaloasí', category: 'branding design' },
    { large: '/img/portfolio/large/23.png', small: '/img/portfolio/small/23.png', alt: 'buk_small', category: 'web design' },
    { large: '/img/portfolio/large/24.png', small: '/img/portfolio/small/24.png', alt: 'acbarnechea', category: 'web design' },
    { large: '/img/portfolio/large/25.png', small: '/img/portfolio/small/25.png', alt: 'PagaloAsí', category: 'web design' },
    { large: '/img/portfolio/large/26.png', small: '/img/portfolio/small/26.png', alt: 'Singularam', category: 'web design' },
  ];

  return (
    <section id="page-portfolio" className="page-portfolio">
      <div className="container">
        <div className="row">
          <header className="section-header">
            <h2 className="section-title"><span>Portafolio</span></h2>
            <div className="spacer"></div>
            <p className="section-subtitle">En este momento hay un grupo de simios actualizando los archivos, muy pronto podras ver mis últimos trabajos.</p>
          </header>
          <div id="grid-controls-wrapper">
            <ul className="nav nav-pills center-pills grid-controls">
              <li className="active filter"><a href="#">All</a></li>
              <li className="filter"><a href="#">Branding</a></li>
              <li className="filter"><a href="#">Diseño</a></li>
              <li className="filter"><a href="#">Web</a></li>
            </ul>
          </div>
          <div>
            <ul id="grid" className="grid-wrapper">
              {portfolioItems.map((item, index) => (
                <li className={`mix ${item.category}`} key={index}>
                  <a href={item.large}>
                    <div className="overlay"><FontAwesomeIcon icon={faSearch} /></div>
                    <img src={item.small} alt={item.alt} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;