import { useState, useMemo } from 'react'
import { useNotesStore } from '../stores/useNotesStore'

export const useSearch = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const { notes } = useNotesStore()

  const filteredNotes = useMemo(() => {
    return notes.filter(note =>
      note.text.toLowerCase().includes(searchTerm.toLowerCase())
    )
  }, [notes, searchTerm])

  return {
    searchTerm,
    setSearchTerm,
    filteredNotes
  }
}