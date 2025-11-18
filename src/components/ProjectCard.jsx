import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          className="project-image"
          onError={(e) => { e.target.onerror = null; e.target.src = '/image/default.svg'; }}
        />
      ) : (
        <div className="project-image-placeholder">
          <span>Image du projet</span>
        </div>
      )}
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.shortDescription}</p>
        <div className="project-technologies">
          {project.technologies.map((tech, index) => (
            <span key={index} className="tech-tag">{tech}</span>
          ))}
        </div>
        <Link to={`/project/${project.id}`} className="project-link">
          Voir les détails
        </Link>
      </div>
    </div>
  );
};

export default ProjectCard;