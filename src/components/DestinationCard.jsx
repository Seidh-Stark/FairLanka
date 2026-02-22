import React from 'react'
import styles from './DestinationCard.module.css'

export default function DestinationCard({data}){
  return (
    <div className={styles.card}>
      <img loading="lazy" src={data.image} alt={data.title} />
      <h4>{data.title}</h4>
    </div>
  )
}
