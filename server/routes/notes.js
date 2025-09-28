import express from 'express'
import Note from '../models/Note.js'
import emailService from '../utils/emailService.js'

const router = express.Router()


router.get('/', async (req, res) => {
  try {
    const notes = await Note.find().sort({ createdAt: -1 })
    
    const transformedNotes = notes.map(note => ({
      id: note._id.toString(),
      text: note.text,
      createdAt: note.createdAt,
      updatedAt: note.updatedAt
    }))

    res.json({
      success: true,
      data: transformedNotes,
      count: transformedNotes.length
    })
  } catch (error) {
    console.error('Get notes error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to fetch notes'
    })
  }
})


router.post('/', async (req, res) => {
  try {
    const { text } = req.body

    if (!text || text.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Note text is required'
      })
    }

    if (text.length > 250) {
      return res.status(400).json({
        success: false,
        error: 'Note cannot exceed 250 characters'
      })
    }

    const note = new Note({ text: text.trim() })
    await note.save()

    res.status(201).json({
      success: true,
      data: {
        id: note._id.toString(),
        text: note.text,
        createdAt: note.createdAt,
        updatedAt: note.updatedAt
      }
    })
  } catch (error) {
    console.error('Create note error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to create note'
    })
  }
})


router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params

    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid note ID format'
      })
    }

    const note = await Note.findByIdAndDelete(id)

    if (!note) {
      return res.status(404).json({
        success: false,
        error: 'Note not found'
      })
    }

    res.json({
      success: true,
      message: 'Note deleted successfully'
    })
  } catch (error) {
    console.error('Delete note error:', error)
    res.status(500).json({
      success: false,
      error: 'Failed to delete note'
    })
  }
})


router.post('/send-email', async (req, res) => {
  try {
    const { email, notes } = req.body

    if (!email || !email.includes('@')) {
      return res.status(400).json({
        success: false,
        error: 'Valid email address is required'
      })
    }

    if (!notes || !Array.isArray(notes) || notes.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Notes array is required'
      })
    }

    await emailService.sendNotesEmail(email, notes)

    res.json({
      success: true,
      message: 'Notes sent to email successfully'
    })
  } catch (error) {
    console.error('Send email error:', error)
    res.status(500).json({
      success: false,
      error: error.message || 'Failed to send email'
    })
  }
})

export default router