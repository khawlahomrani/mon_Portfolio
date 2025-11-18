import React, { useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log('Message envoyé:', formData);
    setIsSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-info">
          <h2>Contactez-moi</h2>
          <p>
            Actuellement en recherche de projet de fin d'études (PFE) en Business Intelligence 
            ou développement web. N'hésitez pas à me contacter pour discuter de collaborations 
            ou opportunités professionnelles.
          </p>
          <div className="contact-details">
            <div className="contact-item">
              <strong>Email:</strong>
              <span>homranikhawla1@gmail.com</span>
            </div>
            <div className="contact-item">
              <strong>Téléphone:</strong>
              <span>+216 25 351 661</span>
            </div>
            <div className="contact-item">
              <strong>Localisation:</strong>
              <span>Tunis, Tunisie</span>
            </div>
            <div className="contact-item">
              <strong>LinkedIn:</strong>
              <span>Khawla.LinkedIn</span>
            </div>
            <div className="contact-item">
              <strong>Formation:</strong>
              <span>Licence en Business Intelligence - ISG Bizerte</span>
            </div>
          </div>
        </div>

        <div className="contact-form-container">
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label>Nom et Prénom</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
                placeholder="Votre message"
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">
              Envoyer le message
            </button>
          </form>

          {isSubmitted && (
            <div className="success-message">
              ✅ Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;