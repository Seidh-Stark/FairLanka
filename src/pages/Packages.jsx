import React, { useEffect, useState } from 'react'
import PackageCard from '../components/PackageCard'
import { fetchPackages } from '../services/packageService'
import styles from './Pages.module.css'

export default function Packages(){
  const [items, setItems] = useState([])
  useEffect(()=>{fetchPackages().then(setItems)},[])
  return (
    <main>
      <section className="container">
        <h2 className={styles.h2}>All Packages</h2>
        <div className={styles.grid}>
          {items.map(i=> <PackageCard key={i.id} pkg={i} />)}
        </div>
      </section>
    </main>
  )
}
