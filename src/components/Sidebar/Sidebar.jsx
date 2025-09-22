import React from 'react'
import { FaHome, FaUser, FaFileAlt, FaBriefcase, FaEnvelope, FaTimes } from 'react-icons/fa'
import { personalInfo } from '../../data/portfolioData'
import './Sidebar.css'

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const menuItems = [
    { id: 'accueil', label: 'Accueil', icon: <FaHome /> },
    { id: 'apropos', label: 'À propos', icon: <FaUser /> },
    { id: 'cv', label: 'CV', icon: <FaFileAlt /> },
    { id: 'portefeuille', label: 'Portefeuille', icon: <FaBriefcase /> },
    { id: 'contact', label: 'Contact', icon: <FaEnvelope /> }
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
    // Fermer la sidebar sur mobile après navigation
    if (window.innerWidth <= 768) {
      toggleSidebar()
    }
  }

  return (
    <>
      {/* Overlay pour mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={toggleSidebar}></div>}
      
      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Header de la sidebar */}
        <div className="sidebar-header">
          <div className="profile-section">
            <div className="profile-image">
              {/* Remplacez par votre photo */}
              <img src={personalInfo.profileImage || "/api/placeholder/80/80"} alt="Profile" />
            </div>
            <h3 className="profile-name">{personalInfo.name}</h3>
            <p className="profile-title">{personalInfo.title}</p>
          </div>
          
          {/* Bouton fermer pour mobile */}
          <button className="close-btn" onClick={toggleSidebar}>
            <FaTimes />
          </button>
        </div>

        {/* Menu de navigation */}
        <ul className="nav-menu">
          {menuItems.map((item) => (
            <li key={item.id} className="nav-item">
              <button 
                onClick={() => scrollToSection(item.id)}
                className="nav-link"
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>

        {/* Footer de la sidebar */}
        <div className="sidebar-footer">    
          <p>&copy; 2024 {personalInfo.name}</p>
        </div>
      </nav>
    </>
  )
}

export default Sidebar