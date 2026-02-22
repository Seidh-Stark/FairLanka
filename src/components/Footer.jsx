import React from 'react'
import styles from './Footer.module.css'

export default function Footer(){
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div>© {new Date().getFullYear()} Fair Lanka</div>
          <div>Built for tourism demonstration</div>
        </div>
      </div>
    </footer>
  )
}
