import { useNotesStore } from '../../stores/useNotesStore'
import { useEmail } from '../../hooks/useEmail'
import EmailModal from '../EmailModal/EmailModal'
import styles from './Toolbar.module.css'

function Toolbar() {
  const { sortNotes, shuffleNotes } = useNotesStore()
  const { modalOpen, setModalOpen, sendEmail, isSending } = useEmail()

  return (
    <>
      <div className={styles.toolbar}>
        <button onClick={() => sortNotes('asc')} title="Сортировка А-Я">
          А-Я ↑
        </button>
        <button onClick={() => sortNotes('desc')} title="Сортировка Я-А">
          Я-А ↓
        </button>
        <button onClick={shuffleNotes} title="Перемешать заметки">
          🔀 Перемешать
        </button>
        <button onClick={() => setModalOpen(true)} title="Отправить на email">
          📧 Отправить
        </button>
      </div>

      <EmailModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSend={sendEmail}
        isSending={isSending}
      />
    </>
  )
}

export default Toolbar