import styles from './Note.module.css'

function Note({ note, onDoubleClick }) {
  return (
    <div 
      className={styles.note}
      onDoubleClick={() => onDoubleClick(note.id)}
    >
      {note.text}
    </div>
  )
}

export default Note