import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const Login = ({ onLogin }) => { 
  const [formData, setFormData] = useState({ 
    email: '',
    password: ''
  });
  const [error, setError] = useState(''); 
  const navigate = useNavigate();

  const handleChange = (e) => { 
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
   
    if (formData.email === 'khawla@gmail.com' && formData.password === '123') {
      onLogin({
        name: 'Khawla Homrani',
        email: formData.email
      });
      navigate('/home');
    } else {
      setError('Email ou mot de passe incorrect');
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Portfolio - Khawla Homrani</h2>
        <p className="login-subtitle">Business Intelligence & Data Scientist</p>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="votre@email.com"
            />
          </div>
          <div className="form-group">
            <label>Mot de passe:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Votre mot de passe"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-btn">Se connecter</button>
        </form>
       
      </div>
    </div>
  );
};

export default Login;