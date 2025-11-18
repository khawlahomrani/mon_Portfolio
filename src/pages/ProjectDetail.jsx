import React from 'react';
import { useParams, Link } from 'react-router-dom';
import '../styles/Projects.css';

const projectsData = [
  {
    id: 1,
    title: "App Book Club - Plateforme de partage de livres",

    shortDescription: "Application web interactive pour gérer et recommander des livres entre membres d'un club de lecture",
    description: "Développement d'une plateforme complète permettant aux membres d'un club de lecture de partager, recommander et gérer leur collection de livres. L'application inclut un système de notation, des recommandations personnalisées et une interface de discussion entre membres.",
    category: "web",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js", "JavaScript", "CSS"],
    image: '/image/app_book.png',
    gallery: ['/image/app_book.png'],
    
  },
  {
    id: 2,
    title: "Application de gestion des dossiers médicaux",
    shortDescription: "Système complet de gestion médicale avec dossiers patients et rendez-vous en ligne",
    description: "Application web médicale permettant la consultation et mise à jour des dossiers médicaux des patients, ainsi que la réservation et annulation de rendez-vous en ligne. Sécurisation des données sensibles et interface intuitive pour le personnel médical.",
    category: "web",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "HTML", "CSS", "JavaScript", "GitHub"],
    image: '/image/med.png',
    gallery: ['/image/med.png'],
    
  },
  {
    id: 3,
    title: "Dashboard Business Intelligence - STB",
    shortDescription: "Tableau de bord analytique pour le suivi des données bancaires",
    description: "Dans le cadre de mon stage à la STB, j'ai participé à la création de tableaux de bord pour le suivi des comptes clients et l'état des cartes bancaires. Utilisation de l'application DigiCarte et analyse des données pour améliorer le suivi client.",
    category: "BI",
    technologies: ["Power BI", "ETL", "SQL", "Analyse de données"],
    image: '/image/db.png',
    gallery: ['/image/db.png'],
    
  },
  {
    id:4,
    title: "Système de gestion comptable",
    shortDescription: "Application de suivi et analyse de données financières",
    category: "business",
    technologies: ["Oracle", "SQL", "Analyse financière"],
    description: "Développé lors de mon stage en comptabilité, ce système permet la saisie comptable et l'analyse de données financières avec génération de rapports automatisés.",
    image: '/image/sys.png',
    gallery: ['/image/sys.png'],
    
    
  }
];

const ProjectDetail = () => {
  const { id } = useParams();
  const project = projectsData.find(p => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="project-detail">
        <div className="not-found">
          <h2>Projet non trouvé</h2>
          <Link to="/projects" className="back-link">Retour aux projets</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="project-detail">
      <Link to="/projects" className="back-link">← Retour aux projets</Link>
      
      <div className="project-detail-content">
        <div className="project-detail-header">
          <h1>{project.title}</h1>
          <span className="project-category">{project.category}</span>
        </div>

        <div className="project-detail-main">
          <div className="project-images">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                className="main-image"
                onError={(e) => { e.target.onerror = null; e.target.src = '/image/default.svg'; }}
              />
            ) : (
              <div className="main-image-placeholder">
                <span>Image du projet</span>
              </div>
            )}
            
          </div>

          <div className="project-info">
            <div className="project-description">
              <h3>Description</h3>
              <p>{project.description}</p>
            </div>

            <div className="project-technologies">
              <h3>Technologies utilisées</h3>
              <div className="tech-list">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag large">{tech}</span>
                ))}
              </div>
            </div>

          
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;