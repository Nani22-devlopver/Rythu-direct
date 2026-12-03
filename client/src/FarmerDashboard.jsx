import './FarmerDashboard.css'

function FarmerDashboard() {
  return (
    <div className="dashboard">

      <header className="dashboard-header">
        <h2>🌾 RYTHU DIRECT</h2>
        <button>Logout</button>
      </header>

      <section className="dashboard-welcome">
        <h1>Welcome, Farmer! 👨‍🌾</h1>
        <p>మీ వ్యవసాయ వివరాలను ఇక్కడ నిర్వహించండి.</p>
        <p>Alluri Sitharama Raju District</p>
      </section>

      <section className="dashboard-cards">

        <div className="dashboard-card">
          <h2>🌱</h2>
          <h3>My Crops</h3>
          <p>Register and manage your crops.</p>
          <button>Add Crop</button>
        </div>

        <div className="dashboard-card">
          <h2>💰</h2>
          <h3>Market Prices</h3>
          <p>Check available crop prices.</p>
          <button>View Prices</button>
        </div>

        <div className="dashboard-card">
          <h2>🤝</h2>
          <h3>Buyer Offers</h3>
          <p>View offers from buyers.</p>
          <button>View Offers</button>
        </div>

        <div className="dashboard-card">
          <h2>💳</h2>
          <h3>Payments</h3>
          <p>Track your payment status.</p>
          <button>View Payments</button>
        </div>

      </section>

    </div>
  )
}

export default FarmerDashboard