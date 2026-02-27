import React, { useEffect, useState } from 'react'
import HeroSection from '../components/HeroSection'
import PackageCard from '../components/PackageCard'
import { fetchPackages } from '../services/packageService'
import styles from './Pages.module.css'
import Features from '../components/Features'
import Testimonials from '../components/Testimonials'
import SearchBar from '../components/SearchBar'
import FeaturedDestinations from '../components/FeaturedDestinations'

export default function Home(){
  const [packages, setPackages] = useState([])
  useEffect(()=>{fetchPackages().then(setPackages)},[])
  return (
    <main>
      <HeroSection />
      <section className="container" style={{paddingTop:28}}>
        <SearchBar onSearch={(q)=>console.log('search',q)} />
        <FeaturedDestinations />
        <h2 className={styles.h2}>Popular Packages</h2>
        <div className={styles.grid}>
          {packages.map(p=> <PackageCard key={p.id} pkg={p} />)}
        </div>
      </section>

      <Features />

      <section className="container" style={{padding:'30px 0'}}>
        <div style={{display:'flex',gap:18,alignItems:'center'}}>
          <img src={encodeURI('/Fair Lanka UI Materials/Home/Title-shape-LG.png')} alt="shape" style={{height:64}} />
          <div>
            <h3 style={{margin:0}}>Why choose Fair Lanka?</h3>
            <p style={{margin:0,color:'var(--muted)'}}>Handpicked itineraries, local guides and transparent pricing.</p>
          </div>
        </div>
      </section>

      <Testimonials />
    </main>
  )
}
