import { useEffect } from 'react'
import NoteForm from '../components/NoteForm/NoteForm'
import Notes from '../components/Notes/Notes.jsx'
import ThemeToggle from '../components/ThemeToggle/ThemeToggle.jsx'
import Toolbar from '../components/Toolbar/Toolbar.jsx'
import SearchBar from '../components/SearchBar/SearchBar.jsx'
import { useNotesStore } from '../stores/useNotesStore.js'
import { useSearch } from '../hooks/useSearch.js'
import styles from './MainLayout.module.css'

function MainLayout() {
  const { notes, addNote, deleteNote, fetchNotes } = useNotesStore()
  const { searchTerm, setSearchTerm, filteredNotes } = useSearch()

  // Загружаем заметки при монтировании компонента
  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  return (
    <div className={styles.container}>
      <ThemeToggle />
      
      <div className={styles.header}>
        <h2>Notes App</h2>
      </div>

      <Toolbar />
      
      <SearchBar 
        value={searchTerm}
        onChange={setSearchTerm}
      />
      
      <Notes 
        notes={filteredNotes} 
        onDeleteNote={deleteNote} 
      />
      
      <NoteForm onAddNote={addNote} />
    </div>
  )
}

export default MainLayout
