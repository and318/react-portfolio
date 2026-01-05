import React from 'react';

const Experience: React.FC = () => {
  const experiences = [
    {
      company: 'Corporación Pedro de Valdivia',
      role: 'Diseñador gráfico web y editorial / 2009 - 2010',
      description: [
        'Diseño y desarrollo web para colegios y pre-universitarios de la corporación Pedro de Valdivia.',
        'Diseño editorial de agendas y anuarios y pruebas multimedia para alumnos de pre-básica.'
      ]
    },
    {
      company: 'Pymefácil',
      role: 'Lead Designer / 2010 - 2012',
      description: [
        'Diseñador gráfico en la primera agencia de emprendimiento de Chile.',
        'Diseño de marca, desarrollo web y estrategia de marketing para nuevas empresas.'
      ]
    },
    {
      company: 'Acid Labs',
      role: 'Diseñador Front-End / 2012 - 2016',
      description: [
        "Diseñador UI/UX de aplicaciones moviles y web y mi mayor acercamiento al mundo de las StartUp's. Participante como mentor en Startup Weekend Concepción y Press & Hack La Serena en el año 2012. Tuve la oportunidad de trabajar en una de las grandes empresa de desarrollo en Chile, colaborar de manera directa en el diseño y desarrollo de apps moviles innovadoras y desarrollos web en lenguaje rails."
      ]
    },
    {
      company: 'R2DA',
      role: 'Co-Founder - Diseñador UI / 2016 - 2017',
      description: [
        '- Co- Fundador R2DA, empresa de desarrollo a medida',
        '- Gestión de equipos TI.',
        '- Diseño de interfaces y apps móviles.'
      ]
    },
    {
      company: 'Rocketbot',
      role: 'Gerente Regional y Co-Founder / 2017 - 2018',
      description: [
        'Co- Fundador de solución RPA con modelo SaaS.',
        '- Gerente regional establecido en Bogotá y generando ventas comerciales en Perú y Bolivia.',
        '- Auditor de procesos para integración y desarrollo de bots de automatización. '
      ]
    },
    {
      company: 'Buk',
      role: 'Diseñador Front-End / 2018 - 2019',
      description: [
        'Diseño e implementación de interfaz para plataforma de Recursos humanos sobre Ruby on rails y postgress.',
        'Actualización de web actual en Wordpress y diseño de gráficas para RRSS.'
      ]
    }
  ];

  return (
    <section id="page-experience" className="page-experience">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title"><span>Experiencia</span></h2>
          <div className="spacer"></div>
          <p className="section-subtitle">por que cada trabajo ha sido una escuela, he trabajado con los mejores</p>
        </header>
        <div className="row">
          {experiences.map((job, index) => (
            <div className="col-md-4" key={index}>
              <article className="experience">
                <header>
                  <h3>{job.company}</h3>
                  <h5>{job.role}</h5>
                </header>
                {job.description.map((p, i) => <p key={i}>{p}</p>)}
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;