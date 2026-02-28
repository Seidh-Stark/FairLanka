import React from 'react'
import styles from './DestinationCard.module.css'
import { motion } from 'framer-motion'

export default function DestinationCard({data}){
  const imgSrc = data.image.startsWith('http') ? data.image : encodeURI(data.image)
  return (
    <motion.div 
      className={styles.card}
      initial={{opacity:0, y:12}}
      whileInView={{opacity:1, y:0}}
      viewport={{once:true, margin:'-100px'}}
      transition={{duration:0.5, ease:'easeOut'}}
      whileHover={{y:-12, scale:1.02}}
    >
      <img loading="lazy" src={imgSrc} alt={data.title} />
      <h4>{data.title}</h4>
    </motion.div>
  )
}
