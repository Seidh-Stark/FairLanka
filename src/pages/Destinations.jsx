import React, { useEffect, useState } from 'react'
import DestinationCard from '../components/DestinationCard'
import { fetchDestinations } from '../services/destinationService'
import styles from './Pages.module.css'

export default function Destinations(){
  const [items, setItems] = useState([])
  useEffect(()=>{fetchDestinations().then(setItems)},[])
  return (
    <main>
      <section className="container">
        <h2 className={styles.h2}>Destinations</h2>
        <div className={styles.grid}>
          {items.map(i=> <DestinationCard key={i.id} data={i} />)}
        </div>
      </section>
    </main>
  )
}
