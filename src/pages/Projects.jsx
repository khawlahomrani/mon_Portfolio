import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';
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

  },
  {
    id: 2,
    title: "Application de gestion des dossiers médicaux",
    shortDescription: "Système complet de gestion médicale avec dossiers patients et rendez-vous en ligne",
    category: "web",
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "HTML", "CSS", "JavaScript", "GitHub"],
    description: "Application web médicale permettant la consultation et mise à jour des dossiers médicaux des patients, ainsi que la réservation et annulation de rendez-vous en ligne. Sécurisation des données sensibles et interface intuitive pour le personnel médical.",
    image: '/image/med.png',
    
  },
  {
    id: 3,
    title: "Dashboard Business Intelligence - STB",
    shortDescription: "Tableau de bord analytique pour le suivi des données bancaires",
    category: "bi",
    technologies: ["Power BI", "ETL", "SQL", "Analyse de données"],
    description: "Dans le cadre de mon stage à la STB, j'ai participé à la création de tableaux de bord pour le suivi des comptes clients et l'état des cartes bancaires. Utilisation de l'application DigiCarte et analyse des données pour améliorer le suivi client.",
    image: '/image/db.png',
    
  },
  {
    id: 4,
    title: "Système de gestion comptable",
    shortDescription: "Application de suivi et analyse de données financières",
    category: "business",
    technologies: ["Java", "Oracle", "SQL", "Analyse financière"],
    description: "Développé lors de mon stage en comptabilité, ce système permet la saisie comptable et l'analyse de données financières avec génération de rapports automatisés.",
    image: '/image/sys.png',
    
  }
];

const Projects = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['all', 'web', 'bi'];

  const filteredProjects = projectsData.filter(project => {
    const matchesCategory = filter === 'all' || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="projects-page">
      <div className="projects-header">
        <h1>Mes Projets</h1>
        <p>Découvrez mes réalisations en développement web, Business Intelligence et gestion de projets</p>
      </div>

      <div className="projects-filters">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Rechercher un projet..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category === 'all' ? 'Tous' : 
               category === 'bi' ? 'Business Intelligence' : 
               category === 'web' ? 'Développement Web' : 'Gestion'}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="no-projects">
          <p>Aucun projet trouvé pour votre recherche.</p>
        </div>
      )}
    </div>
  );
};

export default Projects;