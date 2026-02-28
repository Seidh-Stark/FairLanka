import React from 'react'
import styles from './HeroSection.module.css'
import { motion } from 'framer-motion'

export default function HeroSection(){
  return (
    <section className={styles.hero} style={{backgroundImage:`url('https://images.pexels.com/photos/4827/nature-forest-trees-natural.jpg?auto=compress&cs=tinysrgb&w=1600&h=900')`}}>
      <div className="container">
        <div className={styles.content}>
          <motion.h1 
            className={styles.title}
            initial={{opacity:0, y:30}}
            animate={{opacity:1, y:0}}
            transition={{duration:0.8, ease:'easeOut'}}
          >
            Discover Fair Lanka
          </motion.h1>
          <motion.p 
            className={styles.subtitle}
            initial={{opacity:0, y:20}}
            animate={{opacity:1, y:0}}
            transition={{duration:0.8, delay:0.2, ease:'easeOut'}}
          >
            Tailor-made tours for every traveler.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
