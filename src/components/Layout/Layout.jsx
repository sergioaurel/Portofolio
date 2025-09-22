import React, { useState } from 'react'
import Sidebar from '../Sidebar/Sidebar'
import Accueil from '../../pages/Accueil'
import APropos from '../../pages/APropos'
import CV from '../../pages/CV'
import Portefeuille from '../../pages/Portefeuille'
import Contact from '../../pages/Contact'
import './Layout.css'

const Layout = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen)
  }

  return (
    <div className="layout">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
      
      <main className={`main-content ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        {/* Bouton menu mobile */}
        <button className="menu-toggle" onClick={toggleSidebar}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Sections du portfolio */}
        <section id="accueil" className="section">
          <Accueil />
        </section>

        <section id="apropos" className="section">
          <APropos />
        </section>

        <section id="cv" className="section">
          <CV />
        </section>

        <section id="portefeuille" className="section">
          <Portefeuille />
        </section>

        <section id="contact" className="section">
          <Contact />
        </section>
      </main>
    </div>
  )
}

export default Layout