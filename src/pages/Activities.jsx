import React, { useEffect, useState } from 'react'
import ActivityCard from '../components/ActivityCard'
import { fetchActivities } from '../services/activityService'
import styles from './Pages.module.css'

export default function Activities(){
  const [items, setItems] = useState([])
  useEffect(()=>{fetchActivities().then(setItems)},[])
  return (
    <main>
      <section className="container">
        <h2 className={styles.h2}>Activities</h2>
        <div style={{display:'grid',gridTemplateColumns:'repeat(2,1fr)',gap:16}}>
          {items.map(i=> <ActivityCard key={i.id} a={i} />)}
        </div>
      </section>
    </main>
  )
}
