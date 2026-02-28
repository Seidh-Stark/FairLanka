import React, { useState } from 'react'
import styles from './SearchBar.module.css'
import { motion } from 'framer-motion'

export default function SearchBar({onSearch}){
  const [q, setQ] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  
  return (
    <motion.div 
      className={styles.searchWrap}
      initial={{opacity:0, y:20}}
      animate={{opacity:1, y:0}}
      transition={{duration:0.7, delay:0.3}}
    >
      <motion.input 
        value={q} 
        onChange={(e)=>setQ(e.target.value)}
        onFocus={()=>setIsFocused(true)}
        onBlur={()=>setIsFocused(false)}
        placeholder="Search destinations, activities or packages" 
        className={styles.input}
        whileFocus={{scale:1.02}}
        transition={{duration:0.2}}
      />
      <motion.button 
        className={styles.btn} 
        onClick={()=>onSearch && onSearch(q)}
        whileHover={{scale:1.05}}
        whileTap={{scale:0.95}}
        transition={{duration:0.2}}
      >
        Search
      </motion.button>
    </motion.div>
  )
}
