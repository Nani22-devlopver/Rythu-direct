
require('dotenv').config()

const express = require('express')
const cors = require('cors')
const { Pool } = require('pg')

const app = express()

app.use(cors())
app.use(express.json())

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

app.get('/', (req, res) => {
  res.send('RYTHU DIRECT Backend is Running!')
})

app.get('/test-db', async (req, res) => {
  try {
    await pool.query('SELECT NOW()')
    res.send('PostgreSQL Connected Successfully!')
  } catch (error) {
    console.error(error.message)
    res.status(500).send('Database Connection Failed')
  }
})
app.post('/register-farmer', async (req, res) => {
  try {
    const {
      farmer_name,
      mobile_number,
      district,
      mandal,
      village,
      crop_type
    } = req.body

    const result = await pool.query(
      `INSERT INTO farmers
      (farmer_name, mobile_number, district, mandal, village, crop_type)
      VALUES ($1, $2, $3, $4, $5, $6)
      RETURNING *`,
      [farmer_name, mobile_number, district, mandal, village, crop_type]
    )

    res.status(201).json({
      message: 'Farmer Registered Successfully!',
      farmer: result.rows[0]
    })

  } catch (error) {
    console.error(error.message)
    res.status(500).json({ message: 'Registration Failed' })
  }
})

// CROP REGISTRATION API
app.post('/register-crop', async (req, res) => {
  try {
    const {
      crop_name,
      quantity_kg,
      crop_quality
    } = req.body

    const result = await pool.query(
      `INSERT INTO crops
      (crop_name, quantity_kg, crop_quality)
      VALUES ($1, $2, $3)
      RETURNING *`,
      [crop_name, quantity_kg, crop_quality]
    )

    res.status(201).json({
      message: 'Crop Registered Successfully!',
      crop: result.rows[0]
    })

  } catch (error) {
    console.error(error.message)
    res.status(500).json({
      message: 'Crop Registration Failed'
    })
  }
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})