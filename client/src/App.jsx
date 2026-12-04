
import { useState } from 'react'
import FarmerRegister from './FarmerRegister'
import FarmerDashboard from './FarmerDashboard'
import './App.css'

function App() {
  const [showRegister, setShowRegister] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)

  if (showDashboard) {
    return (
      <FarmerDashboard
        onLogout={() => setShowDashboard(false)}
      />
    )
  }

  if (showRegister) {
    return (
      <FarmerRegister
        onBack={() => setShowRegister(false)}
        onSuccess={() => {
          setShowRegister(false)
          setShowDashboard(true)
        }}
      />
    )
  }

  return (
    <div>
      <nav className="navbar">
        <h2>🌾 RYTHU DIRECT</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>రైతన్నకు సరైన ధరే మా లక్ష్యం!</h1>
        <h2>Welcome to RYTHU DIRECT</h2>
        <p>
          Connecting Farmers Directly with Government
          and Private Buyers.
        </p>
        <p>Alluri Sitharama Raju District, Andhra Pradesh</p>

        <button onClick={() => setShowRegister(true)}>
          Farmer Registration
        </button>
      </section>

      <section className="services" id="services">
        <h2>Our Services</h2>
        <div className="service-grid">
          <div className="service-card">
            <h3>🌾 Crop Registration</h3>
            <p>Register your crops easily.</p>
          </div>
          <div className="service-card">
            <h3>💰 Market Rates</h3>
            <p>Know the available crop prices.</p>
          </div>
          <div className="service-card">
            <h3>🤝 Direct Selling</h3>
            <p>Connect directly with buyers.</p>
          </div>
          <div className="service-card">
            <h3>💳 Payment Tracking</h3>
            <p>Track your crop payment status.</p>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <h2>About RYTHU DIRECT</h2>
        <p>
          Our mission is to help farmers get fair prices
          for their crops through direct market connections.
        </p>
      </section>

      <footer>
        © 2026 RYTHU DIRECT | ASR District
      </footer>
    </div>
  )
}

export default App
