import React from 'react'
import styles from './ActivityCard.module.css'

export default function ActivityCard({a}){
  return (
    <div className={styles.card}>
      <img loading="lazy" src={a.image} alt={a.title} />
      <div className={styles.body}>
        <h4>{a.title}</h4>
        <p>{a.short}</p>
      </div>
    </div>
  )
}
