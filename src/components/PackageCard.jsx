import React from 'react'
import styles from './PackageCard.module.css'
import { Link } from 'react-router-dom'

export default function PackageCard({pkg}){
  return (
    <article className={styles.card}>
      <img loading="lazy" src={pkg.image} alt={pkg.title} className={styles.img} />
      <div className={styles.body}>
        <h3>{pkg.title}</h3>
        <p className={styles.short}>{pkg.short}</p>
        <div className={styles.row}>
          <div className={styles.price}>${pkg.price}</div>
          <Link to={`/packages/${pkg.id}`} className={styles.cta}>View</Link>
        </div>
      </div>
    </article>
  )
}
