import Note from '../Note/Note'
import styles from './Notes.module.css'

function Notes({ notes, onDeleteNote }) {
	return (
		<div className={styles.container}>
			{notes.map((note, index) => (
				<Note note={note} key={note.id}>
					{`${index + 1}. `}
					<button
						onClick={() => {
							onDeleteNote(note.id)
						}}
					>
						X
					</button>
				</Note>
			))}
		</div>
	)
}

export default Notes
