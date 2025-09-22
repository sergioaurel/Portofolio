import React from 'react'
import { motion } from 'framer-motion'
import { FaDownload, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa'
import { experience, education, certifications } from '../data/portfolioData'

const CV = () => {
  const handleDownloadCV = () => {
    // Logique pour télécharger le CV
    console.log('Téléchargement du CV...')
    // window.open('/path-to-your-cv.pdf', '_blank')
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
          Curriculum Vitae
        </motion.h2>
        
        <div className="cv-content">
          {/* Expérience professionnelle */}
          {/* <motion.div 
            className="cv-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3>Expérience professionnelle</h3>
            <div className="timeline">
              {experience.map((exp, index) => (
                <motion.div 
                  key={exp.id}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="timeline-date">{exp.period}</div>
                  <div className="timeline-content">
                    <h4>{exp.title}</h4>
                    <p className="company">
                      <FaMapMarkerAlt /> {exp.company} - {exp.location}
                    </p>
                    <p className="description">{exp.description}</p>
                    
                    <div className="achievements">
                      <h5>Réalisations principales :</h5>
                      <ul>
                        {exp.achievements.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="technologies-used">
                      <strong>Technologies :</strong>
                      <div className="tech-tags">
                        {exp.technologies.map((tech) => (
                          <span key={tech} className="tech-tag-small">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
           */}
          {/* Formation */}
          <motion.div 
            className="cv-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3>Formation</h3>
            <div className="timeline">
              {education.map((edu, index) => (
                <motion.div 
                  key={edu.id}
                  className="timeline-item"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="timeline-date">{edu.period}</div>
                  <div className="timeline-content">
                    <h4>{edu.degree}</h4>
                    <p className="company">
                      <FaMapMarkerAlt /> {edu.school} - {edu.location}
                    </p>
                    <p className="description">{edu.description}</p>
                    <div className="courses">
                      <strong>Cours principaux :</strong> {edu.courses.join(', ')}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          {/* Certifications */}
          {/* <motion.div 
            className="cv-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>Certifications</h3>
            <div className="certifications-grid">
              {certifications.map((cert) => (
                <div key={cert.id} className="certification-card">
                  <h4>{cert.name}</h4>
                  <p className="issuer">{cert.issuer}</p>
                  <p className="date">
                    <FaCalendarAlt /> {cert.date}
                  </p>
                  <p className="credential">ID: {cert.credentialId}</p>
                </div>
              ))}
            </div>
          </motion.div> */}
          
          {/* <motion.div 
            className="cv-download"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
          >
            <button className="btn btn-primary" onClick={handleDownloadCV}>
              <FaDownload /> Télécharger le CV (PDF)
            </button>
          </motion.div> */}
        </div>
      </div>
    </div>
  )
}

export default CV