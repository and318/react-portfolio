import React from 'react';

const Skills: React.FC = () => {
  // The original site used a jQuery plugin (easypiechart) for these skills.
  // This will require a React-compatible library to replicate the animated charts.
  // For now, we are just displaying the skill names and percentages.

  const skills = [
    { name: 'UI/UX', percent: 85 },
    { name: 'App Design', percent: 80 },
    { name: 'HTML / CSS / Saas', percent: 90 },
    { name: 'Bootstrap', percent: 95 },
    { name: 'Wordpress', percent: 85 },
    { name: 'Auditoría de procesos', percent: 80 },
    { name: 'Metodologías Ágiles', percent: 90 },
    { name: 'Suite Adobe', percent: 100 },
  ];

  return (
    <section id="page-skills" className="page-skills">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title"><span>Habilidades</span></h2>
          <div className="spacer"></div>
          <p className="section-subtitle">si ver tv fuera una habilidad, tendría 1000%.</p>
        </header>
        <div className="row">
          {skills.slice(0, 4).map((skill, index) => (
            <div className="col-md-3" key={index}>
              <span className="chart" data-percent={skill.percent}>
                <span className="percent">{skill.percent}</span>
                <h3>{skill.name}</h3>
              </span>
            </div>
          ))}
        </div>
        <div className="row">
          {skills.slice(4, 8).map((skill, index) => (
            <div className="col-md-3" key={index}>
              <span className="chart" data-percent={skill.percent}>
                <span className="percent">{skill.percent}</span>
                <h3>{skill.name}</h3>
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;