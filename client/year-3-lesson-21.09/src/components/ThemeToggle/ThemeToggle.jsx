import { useTheme } from '../../context/theme/useTheme'
import styles from './ThemeToggle.module.css'

function ThemeToggle() {
  const { theme, setThemeDirectly } = useTheme()

  return (
    <div className={styles.themeToggle}>
      <button 
        className={`${styles.themeBtn} ${theme === 'light' ? styles.active : ''}`}
        onClick={() => setThemeDirectly('light')}
        title="Светлая тема"
      >
        ☀️
      </button>
      <button 
        className={`${styles.themeBtn} ${theme === 'blue' ? styles.active : ''}`}
        onClick={() => setThemeDirectly('blue')}
        title="Синяя тема"
      >
        💙
      </button>
      <button 
        className={`${styles.themeBtn} ${theme === 'dark' ? styles.active : ''}`}
        onClick={() => setThemeDirectly('dark')}
        title="Тёмная тема"
      >
        🌙
      </button>
    </div>
  )
}

export default ThemeToggle
