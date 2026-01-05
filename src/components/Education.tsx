import React from 'react';

const Education: React.FC = () => {
  return (
    <section id="page-education" className="page-education">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title"><span>Educación</span></h2>
          <div className="spacer"></div>
          <p className="section-subtitle">Participante de la última generación análoga de la carrera</p>
        </header>
        <div className="row">
          <div className="col-md-12">
            <article className="education">
              <header>
                <h3>Instituto Profesional Los Leones</h3>
                <p>Diseñador Gráfico Publicitario - <strong>Titulación:</strong> 2008</p>
              </header>
              <p>Egresé en el año 2008 aprobando con distinción. Estudiando de manera vespertina por 4 años me dio la
                capacidad de aprovechar al máximo a mis profesores y cada una de sus clases. </p>
              <p>Participe en varios talleres de fotografía publicitaria y redacción publicitaria. Realice mi tésis en la
                historia de las picadas de Santiago y hechos historicos que ocurrieron en ellas, teniendo la oportunidad
                de publicar con un diario capitalino dicho trabajo. </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;