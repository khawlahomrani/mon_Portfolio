import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Login from './pages/Login';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Contact from './pages/Contact';
import './styles/App.css';
import './styles/Navbar.css';
import './styles/Footer.css';
import './styles/Login.css';
import './styles/Home.css';
import './styles/Projects.css';
import './styles/Contact.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false); //setIsLogedIn:met à jour l'état de l'authentification
  const [user, setUser] = useState(null);     //isLogedIn:control l'accés aux pages protégées

  const handleLogin = (userData) => { 
    setIsLoggedIn(true);
    setUser({
      name: 'khawla homrani',
      emai:userData.email
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUser(null);
  };

  return ( 
    <Router> 
      <div className="App"> 
        <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route 
              path="/login" 
              element={ 
                isLoggedIn ? <Navigate to="/home" /> : <Login onLogin={handleLogin} />
              } 
            />
            <Route 
              path="/home" 
              element={isLoggedIn ? <Home user={user} /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/projects" 
              element={isLoggedIn ? <Projects /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/project/:id" 
              element={isLoggedIn ? <ProjectDetail /> : <Navigate to="/login" />} 
            />
            <Route 
              path="/contact" 
              element={isLoggedIn ? <Contact /> : <Navigate to="/login" />} 
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;