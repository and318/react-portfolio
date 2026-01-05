import React from 'react';

const Profile: React.FC = () => {
  return (
    <section id="page-profile" className="page-profile">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title">Perfil</h2>
          <div className="spacer"></div>
          <div className="spacer"></div>
          <p className="section-subtitle">no es fácil resumir la experiencia, pero se hace lo posible.</p>
        </header>
        <div className="row">
          <div className="col-md-3">
            {/* Image will be imported and used here */}
            <div className="profile"><img src="/img/profile.png" alt="profile" /></div>
          </div>
          <div className="col-md-9 space">
            <p>Soy diseñador gráfico publicitario de profesión, pero con los años he evolucionado hacia el lado web de la
              fuerza.
              Desde el año 2009 he trabajado en desarrollo y diseño tanto para web y mobile en diferentes empresas o de
              manera freelance, obteniendo mayor experiencia y mejorando mis competencias a nivel profesional. </p>
            <p>Soy fan del cine, música, fútbol y la tecnología. Creador un desconocido cortometraje de terror llamado <a
                href="https://www.youtube.com/watch?v=56sg2dH8ZVk" target="_blank" rel="noopener noreferrer">"Octavo Piso".</a></p>
            <p>Desde el año 2015 soy docente tanto en la Universidad Los Leones e Instituto profesional Los Leones impartiendo la clase de "Plataformas Web" y "Diseño de interfaces" respectivamente. </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;