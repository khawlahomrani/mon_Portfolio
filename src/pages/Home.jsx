import React from 'react';
import '../styles/Home.css';

const Home = ({ user }) => {
  const skills = ['Power BI', 'ETL', 'SQL/PL-SQL', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Java', 'Python', 'Git/GitLab', 'Scrum', 'Jira'];

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Bonjour, je suis {user?.name }</h1>
            <p className="hero-subtitle">Étudiante en Business Intelligence & Développeuse Full Stack</p>
            <p className="hero-description">
              Étudiante en troisième année à l'Institut Supérieur de Gestion de Bizerte, spécialisée en Business Intelligence (BI). 
              Passionnée par la data et la transformation digitale, je transforme les informations brutes en données exploitables 
              pour soutenir la prise de décision. Je maîtrise les outils BI, le développement web et la gestion de projets.
            </p>
            <div className="contact-info">
              <p>📧 homranikhawla1@gmail.com</p>
              <p>📞 (+216) 25 351 661</p>
              <p>📍 Tunis, Tunisie</p>
            </div>
          </div>
          
        </div>
      </section>

      <section className="education-section">
        <h2>Formation</h2>
        <div className="education-item">
          <h3>Licence en Informatique de Gestion, Business Intelligence</h3>
          <p className="institution">Institut Supérieur de Gestion de Bizerte</p>
          <p className="duration">2023 - 2026</p>
        </div>
        <div className="education-item">
          <h3>Baccalauréat en Sciences Expérimentales</h3>
          <p className="institution">Lycée Bousalem</p>
          <p className="duration">2022</p>
        </div>
      </section>

      <section className="skills-section">
        <h2>Compétences Techniques</h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-item">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="languages-section">
        <h2>Langues</h2>
        <div className="languages-grid">
          <div className="language-item">
            <span className="language-name">Arabe</span>
            <span className="language-level">Langue maternelle</span>
          </div>
          <div className="language-item">
            <span className="language-name">Français</span>
            <span className="language-level">Courant</span>
          </div>
          <div className="language-item">
            <span className="language-name">Anglais</span>
            <span className="language-level">Courant</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;