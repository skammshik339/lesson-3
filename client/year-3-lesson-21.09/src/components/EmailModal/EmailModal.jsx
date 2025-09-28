import { useState } from 'react'
import styles from './EmailModal.module.css'

function EmailModal({ isOpen, onClose, onSend, isSending }) {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email && email.includes('@')) {
      onSend(email)
      setEmail('') // Очищаем поле после отправки
    }
  }

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <div className={styles.modalOverlay} onClick={handleOverlayClick}>
      <div className={styles.modalContent}>
        <h3 className={styles.modalTitle}>Отправить заметки на email</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Введите ваш email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={styles.emailInput}
            required
            disabled={isSending}
          />
          <div className={styles.buttons}>
            <button
              type="button"
              onClick={onClose}
              className={styles.cancelBtn}
              disabled={isSending}
            >
              Отмена
            </button>
            <button
              type="submit"
              className={styles.sendBtn}
              disabled={isSending || !email.includes('@')}
            >
              {isSending ? 'Отправка...' : 'Отправить'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EmailModal