import React from 'react'
import styles from './FeaturedDestinations.module.css'
import { motion } from 'framer-motion'

const items = [
  { id:1, title:'Sigiriya', image:'https://images.pexels.com/photos/4827/nature-forest-trees-natural.jpg?auto=compress&cs=tinysrgb&w=800' },
  { id:2, title:'Ella', image:'https://images.pexels.com/photos/2398221/pexels-photo-2398221.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id:3, title:'Galle', image:'https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=800' }
]

export default function FeaturedDestinations(){
  return (
    <section className={styles.wrap}>
      <div className="container">
        <motion.h2 
          style={{marginBottom:18}}
          initial={{opacity:0, x:-30}}
          whileInView={{opacity:1, x:0}}
          viewport={{once:true}}
          transition={{duration:0.6}}
        >
          Featured Destinations
        </motion.h2>
        <div className={styles.grid}>
          {items.map((it, idx)=> {
            const imgSrc = it.image.startsWith('http') ? it.image : encodeURI(it.image)
            return (
            <motion.div 
              key={it.id} 
              className={styles.card}
              initial={{opacity:0, y:20}}
              whileInView={{opacity:1, y:0}}
              viewport={{once:true, margin:'-80px'}}
              transition={{duration:0.5, delay:idx*0.1}}
              whileHover={{scale:1.05}}
            >
              <img src={imgSrc} alt={it.title} />
              <motion.div 
                className={styles.title}
                whileHover={{y:-6}}
              >
                {it.title}
              </motion.div>
            </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
