import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

export default function Navbar(){
  const [open, setOpen] = useState(false)
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.row}>
          <div className={styles.logo}>Fair Lanka</div>
          <nav className={`${styles.nav} ${open?styles.open:''}`}>
            <NavLink to="/" className={({isActive})=> isActive?styles.active:''}>Home</NavLink>
            <NavLink to="/about" className={({isActive})=> isActive?styles.active:''}>About</NavLink>
            <NavLink to="/destinations" className={({isActive})=> isActive?styles.active:''}>Destinations</NavLink>
            <NavLink to="/activities" className={({isActive})=> isActive?styles.active:''}>Activities</NavLink>
            <NavLink to="/day-tours" className={({isActive})=> isActive?styles.active:''}>Day Tours</NavLink>
            <NavLink to="/packages" className={({isActive})=> isActive?styles.active:''}>Packages</NavLink>
          </nav>
          <button className={styles.burger} onClick={()=>setOpen(v=>!v)} aria-label="menu">☰</button>
        </div>
      </div>
    </header>
  )
}
