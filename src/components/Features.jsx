import React from 'react'
import styles from './Features.module.css'

const items = [
  { title: 'Handpicked itineraries', icon: '/Fair Lanka UI Materials/Home/Activity icons/Explore-Culture-and-Heritage-w.png' },
  { title: 'Local guides', icon: '/Fair Lanka UI Materials/Home/Activity icons/Jeep-Safaris-w.png' },
  { title: 'Small groups', icon: '/Fair Lanka UI Materials/Home/Activity icons/Weddings-w.png' }
]

export default function Features(){
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.grid}>
          {items.map((it, idx)=> (
            <div key={idx} className={styles.item}>
              <img src={encodeURI(it.icon)} alt="" loading="lazy" />
              <h4>{it.title}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
