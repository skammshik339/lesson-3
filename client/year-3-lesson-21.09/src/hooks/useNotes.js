import { useState } from 'react'

const useNotes = (initialNotes = []) => {
	const [notes, setNotes] = useState(initialNotes)

	const addNote = text => {
		const note = {
			id: Math.random().toString(36).substring(2, 9),
			text: text
		}
		setNotes(prevNotes => [...prevNotes, note])
		return note
	}

	const deleteNote = id => {
		setNotes(prevNotes => prevNotes.filter(note => note.id !== id))
	}

	const clearAllNotes = () => {
		setNotes([])
	}
	
	return {
		notes,
		addNote,
		deleteNote
	}
}

export default useNotes
