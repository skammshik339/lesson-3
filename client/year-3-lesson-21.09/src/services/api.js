import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const noteService = {
 
  getAll: async () => {
    const response = await api.get('/notes')
    return response.data.data
  },


  create: async (noteData) => {
    const response = await api.post('/notes', noteData)
    return response.data.data
  },


  delete: async (id) => {
    await api.delete(`/notes/${id}`)
  },


  sendEmail: async (email, notes) => {
    const response = await api.post('/notes/send-email', { email, notes })
    return response.data
  }
}

export default api