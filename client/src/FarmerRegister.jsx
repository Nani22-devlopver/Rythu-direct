
import './FarmerRegister.css'

function FarmerRegister({ onBack, onSuccess }) {
 const handleRegister = async (e) => {
  e.preventDefault()

  const form = e.currentTarget
  const formData = new FormData(form)

  const farmerData = {
    farmer_name: formData.get('farmer_name'),
    mobile_number: formData.get('mobile_number'),
    district: 'Alluri Sitharama Raju',
    mandal: formData.get('mandal'),
    village: formData.get('village'),
    crop_type: formData.get('crop_type')
  }

  try {
    const response = await fetch('http://localhost:5000/register-farmer', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(farmerData)
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Registration Failed')
    }

    alert(data.message)
    form.reset()
    onSuccess()

  } catch (error) {
    alert(error.message)
  }
}

    alert(data.message)
    form.reset()

  } catch (error) {
    alert(error.message)
  }
}

  return (
    <div className="register-page">
      <div className="register-card">

        <button type="button" onClick={onBack}>
          ← Back to Home
        </button>

        <h1>🌾 Farmer Registration</h1>
        <p>రైతు నమోదు | Register as a Farmer</p>

        <form onSubmit={handleRegister}>
          <label>Farmer Name / రైతు పేరు</label>
          <input
  type="text"
  name="farmer_name"
  placeholder="Enter your full name"
  required
/>

          <label>Mobile Number / మొబైల్ నంబర్</label>
         <input
  type="tel"
  name="mobile_number"
  placeholder="Enter mobile number"
  pattern="[6-9][0-9]{9}"
  maxLength="10"
  required
/>

          <label>District / జిల్లా</label>
          <input type="text" value="Alluri Sitharama Raju" readOnly />

          <label>Mandal / మండలం</label>
          <input
  type="text"
  name="mandal"
  placeholder="Enter your mandal"
  required
/>

          <label>Village / గ్రామం</label>
          <input
  type="text"
  name="village"
  placeholder="Enter your village"
  required
/>

          <label>Crop Type / పంట రకం</label>
         <select name="crop_type" defaultValue="" required>
            <option value="" disabled>Select Crop</option>
            <option>Rice / వరి</option>
            <option>Ragi / రాగులు</option>
            <option>Maize / మొక్కజొన్న</option>
            <option>Groundnut / వేరుశెనగ</option>
            <option>Black Gram / మినుములు</option>
            <option>Mango / మామిడి</option>
            <option>Cashew / జీడిమామిడి</option>
            <option>Other / ఇతర పంటలు</option>
          </select>

          <button type="submit">
            Register Now / నమోదు చేయండి
          </button>
        </form>
      </div>
    </div>
  )
}

export default FarmerRegister
