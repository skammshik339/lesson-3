import { create } from 'zustand'
import { noteService } from '../services/api'

export const useNotesStore = create((set, get) => ({
  notes: [],
  loading: false,
  error: null,

  
  fetchNotes: async () => {
    set({ loading: true, error: null })
    try {
      const notes = await noteService.getAll()
      set({ notes, loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
    }
  },

  addNote: async (text) => {
    if (text.trim().length === 0) return
    if (text.length > 250) return
    
    try {
      const newNote = await noteService.create({ text })
      set(state => ({ notes: [...state.notes, newNote] }))
    } catch (error) {
      set({ error: error.message })
    }
  },


  deleteNote: async (id) => {
    try {
      await noteService.delete(id)
      set(state => ({ notes: state.notes.filter(note => note.id !== id) }))
    } catch (error) {
      set({ error: error.message })
    }
  },


  sortNotes: (order) => {
    const { notes } = get()
    const sorted = [...notes].sort((a, b) => {
      if (order === 'asc') return a.text.localeCompare(b.text)
      return b.text.localeCompare(a.text)
    })
    set({ notes: sorted })
  },

  shuffleNotes: () => {
    const { notes } = get()
    const shuffled = [...notes].sort(() => Math.random() - 0.5)
    set({ notes: shuffled })
  }
}))