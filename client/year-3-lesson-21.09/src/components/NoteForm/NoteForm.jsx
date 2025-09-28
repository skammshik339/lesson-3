import { useRef, useState } from 'react'
import styles from './NoteForm.module.css'

function NoteForm({ onAddNote }) {
  const [charCount, setCharCount] = useState(0)
  const inputRef = useRef()

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = inputRef.current.value.trim()
    
    if (text && text.length <= 250) {
      onAddNote(text)
      inputRef.current.value = ''
      setCharCount(0)
    }
  }

  const handleInputChange = () => {
    const text = inputRef.current.value
    setCharCount(text.length)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputContainer}>
        <input
          ref={inputRef}
          type="text"
          placeholder="New note..."
          maxLength={250}
          onChange={handleInputChange}
          className={styles.input}
        />
        <div className={styles.counter}>
          {charCount} / 250
        </div>
      </div>
      <button type="submit" disabled={charCount === 0 || charCount > 250}>
        +
      </button>
    </form>
  )
}

export default NoteForm
