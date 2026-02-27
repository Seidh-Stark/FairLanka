import React from 'react'
import styles from './Testimonials.module.css'

const testimonials = [
  { id:1, name:'S. Perera', text:'Fantastic service and unforgettable experiences.' },
  { id:2, name:'L. Silva', text:'Well organized and great guides.' }
]

export default function Testimonials(){
  return (
    <section className={styles.testimonials} style={{backgroundImage:`url(${encodeURI('/Fair Lanka UI Materials/Home/testimonials-back-pic.jpg')})`}}>
      <div className="container">
        <h3 className={styles.title}>What travelers say</h3>
        <div className={styles.grid}>
          {testimonials.map(t=> (
            <blockquote key={t.id} className={styles.card}>
              <p>{t.text}</p>
              <cite>— {t.name}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
