import React from 'react'
import styles from './HeroSection.module.css'

export default function HeroSection(){
  return (
    <section className={styles.hero} style={{backgroundImage:`url(${encodeURI('/Fair Lanka UI Materials/Home/activities-back-pic.jpg')})`}}>
      <div className="container">
        <div className={styles.content}>
          <h1 className={styles.title}>Discover Fair Lanka</h1>
          <p className={styles.subtitle}>Tailor-made tours for every traveler.</p>
        </div>
      </div>
    </section>
  )
}
