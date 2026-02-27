import React, { useState } from 'react'
import styles from './SearchBar.module.css'

export default function SearchBar({onSearch}){
  const [q, setQ] = useState('')
  return (
    <div className={styles.searchWrap}>
      <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Search destinations, activities or packages" className={styles.input} />
      <button className={styles.btn} onClick={()=>onSearch && onSearch(q)}>Search</button>
    </div>
  )
}
