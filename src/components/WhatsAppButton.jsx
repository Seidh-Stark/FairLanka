import React from 'react'
import styles from './WhatsAppButton.module.css'

export default function WhatsAppButton(){
  const phoneNumber = '+94769132482' // Replace with your WhatsApp number (country code + number, no spaces/dashes)
  const message = 'Hi, I am interested in your tours. Can you help me?'
  
  const handleClick = () => {
    const url = `https://wa.me/${+94769132482}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }
  
  return (
    <button className={styles.whatsappBtn} onClick={handleClick} title="Chat with us on WhatsApp" aria-label="WhatsApp">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="currentColor" d="M14 2C7.37 2 2 7.37 2 14c0 2.2.53 4.28 1.47 6.1L2.4 25.6l6.2-1.98C10.6 25.42 12.23 26 14 26c6.63 0 12-5.37 12-12S20.63 2 14 2zm0 21.5c-1.6 0-3.15-.4-4.5-1.12l-.32-.18-3.3 1.06.92-3.16-.2-.32C4.76 16.9 4.5 15.5 4.5 14c0-5.24 4.26-9.5 9.5-9.5 5.24 0 9.5 4.26 9.5 9.5-5.24 5.24-9.5 9.5-9.5 9.5zm5.25-7.1c-.3-.15-1.75-.86-2.02-.96-.27-.1-.46-.15-.65.15-.2.3-.76.96-.93 1.16-.17.2-.34.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.025-.52-.075-.15-.66-1.6-.91-2.2-.24-.57-.48-.5-.66-.51-.17-.01-.36-.01-.56-.01-.2 0-.52.07-.78.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.75-.72 2-.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.56-.35z"/>
      </svg>
    </button>
  )
}
