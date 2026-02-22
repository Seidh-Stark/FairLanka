import React, { useEffect, useState } from 'react'
import HeroSection from '../components/HeroSection'
import PackageCard from '../components/PackageCard'
import { fetchPackages } from '../services/packageService'
import styles from './Pages.module.css'

export default function Home(){
  const [packages, setPackages] = useState([])
  useEffect(()=>{fetchPackages().then(setPackages)},[])
  return (
    <main>
      <HeroSection />
      <section className="container">
        <h2 className={styles.h2}>Popular Packages</h2>
        <div className={styles.grid}>
          {packages.map(p=> <PackageCard key={p.id} pkg={p} />)}
        </div>
      </section>
    </main>
  )
}
