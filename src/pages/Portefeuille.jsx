// pages/Portefeuille.jsx - Version sans image dans le modal
import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaEye, FaCode, FaStar } from 'react-icons/fa'
import { projects } from '../data/portfolioData'

const Portefeuille = () => {
  const [filter, setFilter] = useState('Tous')
  const [selectedProject, setSelectedProject] = useState(null)
  
  // Obtenir les catégories uniques
  const categories = ['Tous', ...new Set(projects.map(project => project.category))]
  
  // Filtrer les projets
  const filteredProjects = filter === 'Tous' 
    ? projects 
    : projects.filter(project => project.category === filter)

  const openProjectModal = (project) => {
    setSelectedProject(project)
  }

  const closeProjectModal = () => {
    setSelectedProject(null)
  }

  return (
    <div className="container">
      <div className="section-content">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Mes Projets
        </motion.h2>
        
        {/* Filtres */}
        <motion.div 
          className="project-filters"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${filter === category ? 'active' : ''}`}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </motion.div>
        
        {/* Grille de projets */}
        <motion.div 
          className="projects-grid"
          layout
        >
          <AnimatePresence>
            {filteredProjects.map((projet) => (
              <motion.div
                key={projet.id}
                className="project-card"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -10 }}
              >
                <div className="project-image">
                  <img src={projet.image} alt={projet.title} />
                  <div className="project-overlay">
                    <button 
                      className="overlay-btn"
                      onClick={() => openProjectModal(projet)}
                    >
                      <FaEye /> Détails
                    </button>
                  </div>
                </div>
                
                <div className="project-content">
                  <div className="project-header">
                    <h3>{projet.title}</h3>
                    <span className={`status-badge ${projet.status.toLowerCase().replace(' ', '-')}`}>
                      {projet.status}
                    </span>
                  </div>
                  
                  <p>{projet.description}</p>
                  
                  <div className="project-technologies">
                    {projet.technologies.slice(0, 4).map((tech, index) => (
                      <span key={index} className="tech-tag">{tech}</span>
                    ))}
                    {projet.technologies.length > 4 && (
                      <span className="tech-tag more">+{projet.technologies.length - 4}</span>
                    )}
                  </div>
                  
                  <div className="project-links">
                    <a href={projet.github} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                      <FaGithub /> Code
                    </a>
                    <a href={projet.demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                      <FaExternalLinkAlt /> Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
      
      {/* Modal de détails du projet - SANS IMAGE */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProjectModal}
          >
            <motion.div
              className="project-modal"
              initial={{ opacity: 0, scale: 0.8, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 50 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeProjectModal}>×</button>
              
              {/* Contenu du modal - layout en une seule colonne */}
              <div className="modal-content-single">
                <div className="modal-details">
                  <h3>{selectedProject.title}</h3>
                  <p className="modal-description">{selectedProject.longDescription}</p>
                  
                  <div className="modal-features">
                    <h4>Fonctionnalités principales</h4>
                    <ul>
                      {selectedProject.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="modal-technologies">
                    <h4>Technologies utilisées</h4>
                    <div className="tech-list">
                      {selectedProject.technologies.map((tech, index) => (
                        <span key={index} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="modal-links">
                    <a href={selectedProject.github} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
                      <FaGithub /> Voir le code
                    </a>
                    <a href={selectedProject.demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                      <FaExternalLinkAlt /> Voir la demo
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Portefeuille