import React from 'react'
import { BrowserRouter as Router } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import './styles/App.css'
import './styles/pages.css'
import './styles/advanced.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Layout />
      </div>
    </Router>
  )
}

export default App