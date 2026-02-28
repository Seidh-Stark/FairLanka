import React from 'react'
import styles from './Testimonials.module.css'
import { motion } from 'framer-motion'

const testimonials = [
  { id:1, name:'S. Perera', text:'Fantastic service and unforgettable experiences.' },
  { id:2, name:'L. Silva', text:'Well organized and great guides.' }
]

export default function Testimonials(){
  return (
    <section className={styles.testimonials} style={{backgroundImage:`url('https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=1600&h=900')`}}>
      <div className="container">
        <motion.h3 
          className={styles.title}
          initial={{opacity:0, y:-20}}
          whileInView={{opacity:1, y:0}}
          viewport={{once:true}}
          transition={{duration:0.6}}
        >
          What travelers say
        </motion.h3>
        <div className={styles.grid}>
          {testimonials.map((t, idx)=> (
            <motion.blockquote 
              key={t.id} 
              className={styles.card}
              initial={{opacity:0, scale:0.95}}
              whileInView={{opacity:1, scale:1}}
              viewport={{once:true, margin:'-100px'}}
              transition={{duration:0.5, delay:idx*0.15}}
              whileHover={{y:-8, scale:1.04}}
            >
              <p>{t.text}</p>
              <cite>— {t.name}</cite>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
