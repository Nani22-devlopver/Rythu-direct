import { useState } from 'react'
import './FarmerDashboard.css'

function FarmerDashboard({ onLogout }) {
  const [showCropForm, setShowCropForm] = useState(false)
const handleCropRegister = async (e) => {
  e.preventDefault()

  const formData = new FormData(e.currentTarget)

  const cropData = {
    crop_name: formData.get('crop_name'),
    quantity_kg: formData.get('quantity_kg'),
    crop_quality: formData.get('crop_quality')
  }

  try {
    const response = await fetch('http://localhost:5000/register-crop', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(cropData)
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Crop Registration Failed')
    }

    alert(data.message)
    e.currentTarget.reset()
    setShowCropForm(false)

  } catch (error) {
    alert(error.message)
  }
}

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
{showCropForm && (
  <section className="crop-form">
    <h2>🌱 Crop Registration</h2>

   <form onSubmit={handleCropRegister}>
  <label>Crop Name</label>
  <input
    type="text"
    name="crop_name"
    placeholder="Enter crop name"
    required
  />

  <label>Quantity (in kg)</label>
  <input
    type="number"
    name="quantity_kg"
    placeholder="Enter quantity"
    min="1"
    required
  />

  <label>Crop Quality</label>
  <select name="crop_quality" required>
    <option value="">Select Quality</option>
    <option value="High">High</option>
    <option value="Medium">Medium</option>
    <option value="Low">Low</option>
  </select>

  <button type="submit">Register Crop</button>

  <button
    type="button"
    onClick={() => setShowCropForm(false)}
  >
    Cancel
  </button>
</form> 
  </section>
)}
      <section className="dashboard-cards">

        <div className="dashboard-card">
          <h2>🌱</h2>
          <h3>My Crops</h3>
          <p>Register and manage your crops.</p>
         <button onClick={() => setShowCropForm(true)}>
  Add Crop
</button>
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