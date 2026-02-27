import React, { useState } from 'react'
import styles from './Footer.module.css'

export default function Footer(){
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  
  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    console.log('Newsletter signup:', {name, email, message})
    setEmail('')
    setName('')
    setMessage('')
    alert('Thank you for subscribing!')
  }
  
  return (
    <footer className={styles.footer}>
      <div className={styles.bgOverlay}></div>
      
      <div className="container">
        <div className={styles.footerContent}>
          {/* Column 1: Sri Lanka */}
          <div className={styles.column}>
            <h4 className={styles.colTitle}>SRI LANKA</h4>
            <ul className={styles.links}>
              <li><a href="/about">About Us</a></li>
              <li><a href="/packages">Packages</a></li>
              <li><a href="/destinations">Destinations</a></li>
              <li><a href="/">Our Services</a></li>
              <li><a href="/">Contact Us</a></li>
            </ul>
          </div>
          
          {/* Column 2: Useful Links */}
          <div className={styles.column}>
            <h4 className={styles.colTitle}>USEFUL LINKS</h4>
            <ul className={styles.links}>
              <li><a href="#">Department of Immigration</a></li>
              <li><a href="#">Sri Lanka Tourism</a></li>
              <li><a href="#">Elections, Travel Authorization</a></li>
              <li><a href="#">Sri Lankan Embassies</a></li>
              <li><a href="#">Department of Wildlife</a></li>
              <li><a href="#">Sri Lanka Transport Board</a></li>
              <li><a href="#">Sri Lanka Police</a></li>
              <li><a href="#">Department of Motor Traffic</a></li>
              <li><a href="#">Airport & Aviation Services</a></li>
            </ul>
          </div>
          
          {/* Column 3: Connect With Us */}
          <div className={styles.column}>
            <h4 className={styles.colTitle}>CONNECT WITH US</h4>
            <div className={styles.socialBox}>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.fbLarge} title="Facebook">
                <svg width="60" height="60" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <div className={styles.socialIcons}>
                <a href="https://facebook.com" className={styles.socialIcon} title="Facebook">f</a>
                <a href="https://instagram.com" className={styles.socialIcon} title="Instagram">📷</a>
                <a href="https://linkedin.com" className={styles.socialIcon} title="LinkedIn">in</a>
                <a href="https://twitter.com" className={styles.socialIcon} title="Twitter">𝕏</a>
              </div>
            </div>
          </div>
          
          {/* Column 4: Newsletter */}
          <div className={styles.column}>
            <h4 className={styles.colTitle}>NEWSLETTER SIGNUP</h4>
            <form onSubmit={handleNewsletterSubmit} className={styles.newsletterForm}>
              <input 
                type="text" 
                placeholder="NAME" 
                value={name}
                onChange={(e)=>setName(e.target.value)}
                required
              />
              <input 
                type="email" 
                placeholder="EMAIL" 
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                required
              />
              <textarea 
                placeholder="YOUR MESSAGE OR DIRECTIONS"
                rows="4"
                value={message}
                onChange={(e)=>setMessage(e.target.value)}
              ></textarea>
              <button type="submit" className={styles.submitBtn}>SUBMIT</button>
            </form>
          </div>
        </div>
      </div>
      
      {/* Bottom Section */}
      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomContent}>
            <div className={styles.logoSection}>
              <div className={styles.logoIcon}>
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 2C10.06 2 2 10.06 2 20s8.06 18 18 18 18-8.06 18-18S29.94 2 20 2zm8 14h-6v2h6v-2zm-8 8c-3.32 0-6-2.68-6-6s2.68-6 6-6 6 2.68 6 6-2.68 6-6 6z" fill="white"/>
                </svg>
              </div>
              <div>
                <h3>Fair Lanka Travels (Pvt) Ltd</h3>
                <p>No. 18/1, Sri Sangaraja Mawatha, Colombo 10, Sri Lanka</p>
                <p>T: +94 76 447 4114 | +94 76 913 2482</p>
                <p>E: info@fairlankatravels.com</p>
                <p>W: www.fairlankatravels.com</p>
              </div>
            </div>
            <div className={styles.copyright}>
              <p>© {new Date().getFullYear()} Fair Lanka Travels. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
