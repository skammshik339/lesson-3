import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import notesRoutes from './routes/notes.js'
import emailService from './utils/emailService.js'


dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000


app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/notes', notesRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    message: 'Server is running!', 
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  })
})


app.get('/api/email-test', async (req, res) => {
  try {
    const isConnected = await emailService.verifyConnection()
    res.json({ 
      success: true, 
      emailConfigured: !!process.env.EMAIL_USER,
      smtpConnected: isConnected 
    })
  } catch (error) {
    res.json({ 
      success: false, 
      error: error.message 
    })
  }
})


const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    
    if (process.env.EMAIL_USER) {
      console.log('📧 Email configured for:', process.env.EMAIL_USER)
      await emailService.verifyConnection()
    } else {
      console.log('⚠️ Email not configured - check .env file')
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`)
      console.log(`📝 API available at http://localhost:${PORT}/api`)
      console.log(`📧 Email test: http://localhost:${PORT}/api/email-test`)
    })
  } catch (error) {
    console.error('❌ Failed to start server:', error)
    process.exit(1)
  }
}

startServer()