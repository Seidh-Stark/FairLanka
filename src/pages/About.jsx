import React from 'react'
import styles from './About.module.css'

export default function About(){
  return (
    <main>
      <section className={styles.hero} style={{backgroundImage:`url(${encodeURI('/Fair Lanka UI Materials/Home/Title-shape-DG.png')})`}}>
        <div className="container">
          <div className={styles.heroInner}>
            <div>
              <h1>About Fair Lanka</h1>
              <p className={styles.lead}>We design meaningful travel experiences that celebrate local culture, nature and community.</p>
            </div>
            <img src={encodeURI('/Fair Lanka UI Materials/Home/FL-logo-white.png')} alt="logo" className={styles.logo} />
          </div>
        </div>
      </section>

      <section className="container">
        <div className={styles.grid}>
          <div className={styles.col}>
            <h3>Our Mission</h3>
            <p>To create sustainable, authentic and responsible travel itineraries across Sri Lanka that support local communities and protect natural heritage.</p>
            <p>We collaborate with local guides, small businesses and conservation partners to deliver memorable trips that matter.</p>
          </div>
          <div className={styles.col}>
            <h3>Our Approach</h3>
            <ul>
              <li>Handpicked local partners</li>
              <li>Small-group departures</li>
              <li>Flexible, responsible travel</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.statsWrap}>
        <div className="container">
          <div className={styles.stats}>
            <div className={styles.stat}><div className={styles.num}>120+</div><div className={styles.label}>Tours planned</div></div>
            <div className={styles.stat}><div className={styles.num}>85+</div><div className={styles.label}>Local partners</div></div>
            <div className={styles.stat}><div className={styles.num}>4.9</div><div className={styles.label}>Avg. rating</div></div>
            <div className={styles.stat}><div className={styles.num}>10+</div><div className={styles.label}>Years experience</div></div>
          </div>
        </div>
      </section>

      <section className="container" style={{padding:'40px 0'}}>
        <h3>Meet the Team</h3>
        <div className={styles.teamGrid}>
          <div className={styles.member}>
            <div className={styles.avatar} style={{backgroundImage:`url(${encodeURI('/Fair Lanka UI Materials/Home/footer-back-pic.jpg')})`}} />
            <div className={styles.name}>S. Fernando</div>
            <div className={styles.role}>Founder & Guide</div>
          </div>
          <div className={styles.member}>
            <div className={styles.avatar} style={{backgroundImage:`url(${encodeURI('/Fair Lanka UI Materials/Home/day-tours-back-pic.jpg')})`}} />
            <div className={styles.name}>A. Perera</div>
            <div className={styles.role}>Operations</div>
          </div>
          <div className={styles.member}>
            <div className={styles.avatar} style={{backgroundImage:`url(${encodeURI('/Fair Lanka UI Materials/Home/activities-back-pic.jpg')})`}} />
            <div className={styles.name}>L. Silva</div>
            <div className={styles.role}>Experience Designer</div>
          </div>
        </div>
      </section>
    </main>
  )
}
