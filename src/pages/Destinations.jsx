import React, { useEffect, useState } from 'react'
import styles from './Destinations.module.css'
import destinationsData from '../data/destinationsData'

export default function Destinations(){
  const [items, setItems] = useState([])
  useEffect(()=>{
    setTimeout(()=>setItems(destinationsData), 200)
  },[])
  
  return (
    <main>
      <section className={styles.hero}>
        <div className="container">
          <h1>Explore Sri Lanka</h1>
          <p className={styles.lead}>Discover enchanting destinations from ancient rock fortresses to pristine beaches</p>
        </div>
      </section>
      
      <section className="container" style={{paddingTop:32}}>
        <div className={styles.grid}>
          {items.map(d=> (
            <article key={d.id} className={styles.card}>
              <div className={styles.imgWrap} style={{backgroundImage:`url(${encodeURI(d.image)})`}}>
                <img src={encodeURI(d.icon)} alt="" className={styles.icon} />
              </div>
              <div className={styles.body}>
                <h3>{d.title}</h3>
                <p>{d.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
