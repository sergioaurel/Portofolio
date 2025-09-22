import React from 'react'
import { motion } from 'framer-motion'
import { personalInfo, skills } from '../data/portfolioData'

const APropos = () => {
  const skillCategories = [
    { title: "Frontend", skills: skills.frontend, color: "bg-blue-500" },
    { title: "Backend", skills: skills.backend, color: "bg-green-500" },
    { title: "Outils & DevOps", skills: skills.tools, color: "bg-purple-500" },
    { title: "Soft Skills", skills: skills.soft, color: "bg-orange-500" }
  ]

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
          À propos de moi
        </motion.h2>
        
        {/* Section description et statistiques */}
        <motion.div 
          className="about-text"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          {personalInfo.aboutDescription.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          
          <div className="about-stats">
            <div className="stat-item">
              <h4>1</h4>
              <p>Années d'expérience</p>
            </div>
            <div className="stat-item">
              <h4>10+</h4>
              <p>Projets réalisés</p>
            </div>
            <div className="stat-item">
              <h4>10+</h4>
              <p>Technologies maîtrisées</p>
            </div>
          </div>
        </motion.div>
        
        {/* Section compétences - maintenant en dessous */}
        <motion.div 
          className="skills-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <h3>Compétences techniques</h3>
          <div className="skills-grid">
            {skillCategories.map((category, index) => (
              <motion.div 
                key={category.title}
                className="skill-category"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <h4>{category.title}</h4>
                <ul>
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li 
                      key={skill}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: skillIndex * 0.05 }}
                      viewport={{ once: true }}
                    >
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default APropos