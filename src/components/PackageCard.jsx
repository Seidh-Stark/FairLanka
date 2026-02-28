import React from 'react'
import styles from './PackageCard.module.css'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function PackageCard({pkg}){
  const imgSrc = pkg.image.startsWith('http') ? pkg.image : encodeURI(pkg.image)
  return (
    <motion.article className={styles.card} initial={{opacity:0, y:8}} animate={{opacity:1,y:0}} transition={{duration:0.45}}>
      <img loading="lazy" src={imgSrc} alt={pkg.title} className={styles.img} />
      <div className={styles.body}>
        <h3>{pkg.title}</h3>
        <p className={styles.short}>{pkg.short}</p>
        <div className={styles.row}>
          <div className={styles.price}>${pkg.price}</div>
          <Link to={`/packages/${pkg.id}`} className={styles.cta}>View</Link>
        </div>
      </div>
    </motion.article>
  )
}
