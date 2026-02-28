import React from 'react'
import styles from './Features.module.css'
import { motion } from 'framer-motion'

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
            <motion.div 
              key={idx} 
              className={styles.item}
              initial={{opacity:0, y:20}}
              whileInView={{opacity:1, y:0}}
              viewport={{once:true, margin:'-80px'}}
              transition={{duration:0.5, delay:idx*0.1}}
              whileHover={{y:-8, scale:1.05}}
            >
              <motion.img 
                src={encodeURI(it.icon)} 
                alt="" 
                loading="lazy"
                whileHover={{scale:1.15, rotate:8}}
                transition={{type:'spring', stiffness:300}}
              />
              <h4>{it.title}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
