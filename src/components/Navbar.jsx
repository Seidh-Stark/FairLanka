import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Navbar.module.css'

function NavItem({to, label, isActive}) {
  const [ripples, setRipples] = useState([])
  
  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const newRipple = {id: Date.now(), x, y}
    setRipples(prev => [...prev, newRipple])
    setTimeout(()=> setRipples(prev => prev.filter(r => r.id !== newRipple.id)), 600)
  }
  
  return (
    <NavLink 
      to={to} 
      className={({isActive: childIsActive})=> childIsActive ? styles.active : styles.link}
      onClick={handleClick}
      style={{position: 'relative', overflow: 'hidden'}}
    >
      {ripples.map(ripple => (
        <span
          key={ripple.id}
          className={styles.ripple}
          style={{
            left: ripple.x,
            top: ripple.y
          }}
        />
      ))}
      {label}
    </NavLink>
  )
}

export default function Navbar(){
  const [open, setOpen] = useState(false)
  
  const handleBurgerClick = () => {
    setOpen(v => !v)
  }
  
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.row}>
          <div className={styles.brand}>
            <img src={encodeURI('/Fair Lanka UI Materials/Home/FL-logo-colour.png')} alt="Fair Lanka" className={styles.logoImg} />
          </div>
          <nav className={`${styles.nav} ${open?styles.open:''}`}>
            <NavItem to="/" label="Home" />
            <NavItem to="/about" label="About" />
            <NavItem to="/destinations" label="Destinations" />
            <NavItem to="/activities" label="Activities" />
            <NavItem to="/day-tours" label="Day Tours" />
            <NavItem to="/packages" label="Packages" />
            <a href="/packages" className={styles.ctaButton}>Book Now</a>
          </nav>
          <button className={styles.burger} onClick={handleBurgerClick} aria-label="menu">☰</button>
        </div>
      </div>
    </header>
  )
}
