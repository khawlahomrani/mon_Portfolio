import React from 'react';
import { Link, useNavigate } from 'react-router-dom'; //useNavigate: permet la navigation programmatique


const Navbar = ({ isLoggedIn, onLogout }) => {
  const navigate = useNavigate(); 

  const handleLogout = () => {
    onLogout();//onLogout: appelle la fonction de déconnexion passée en tant que prop
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/home" className="nav-logo">
          Khawla Homrani
        </Link>
        <ul className="nav-menu">
          {isLoggedIn && (
            <>
              <li className="nav-item">
                <Link to="/home" className="nav-link">Accueil</Link>
              </li>
              <li className="nav-item">
                <Link to="/projects" className="nav-link">Projets</Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className="nav-link">Contact</Link>
              </li>
              <li className="nav-item">
                <button onClick={handleLogout} className="logout-btn">
                  Déconnexion
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;