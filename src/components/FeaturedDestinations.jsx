import React from 'react'
import styles from './FeaturedDestinations.module.css'

const items = [
  { id:1, title:'Sigiriya', image:'/Fair Lanka UI Materials/Destinations/sigiriya.jpg' },
  { id:2, title:'Ella', image:'/Fair Lanka UI Materials/Destinations/ella.jpg' },
  { id:3, title:'Galle', image:'/Fair Lanka UI Materials/Destinations/galle.jpg' }
]

export default function FeaturedDestinations(){
  return (
    <section className={styles.wrap}>
      <div className="container">
        <h2 style={{marginBottom:18}}>Featured Destinations</h2>
        <div className={styles.grid}>
          {items.map(it=> (
            <div key={it.id} className={styles.card}>
              <img src={encodeURI(it.image)} alt={it.title} />
              <div className={styles.title}>{it.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
