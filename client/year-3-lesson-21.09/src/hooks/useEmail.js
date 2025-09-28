import { useState } from 'react'
import { useNotesStore } from '../stores/useNotesStore'
import { noteService } from '../services/api'

export const useEmail = () => {
  const [isSending, setIsSending] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const { notes } = useNotesStore()

  const sendEmail = async (email) => {
    setIsSending(true)
    try {
      await noteService.sendEmail(email, notes)
      alert('Заметки успешно отправлены на email!')
      setModalOpen(false)
    } catch (error) {
      alert('Ошибка отправки: ' + error.message)
    } finally {
      setIsSending(false)
    }
  }

  return {
    isSending,
    modalOpen,
    setModalOpen,
    sendEmail
  }
}