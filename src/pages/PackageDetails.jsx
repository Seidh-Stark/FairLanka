import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { fetchPackageById } from '../services/packageService'

export default function PackageDetails(){
  const { id } = useParams()
  const [pkg, setPkg] = useState(null)
  useEffect(()=>{fetchPackageById(id).then(setPkg)},[id])
  if(!pkg) return <div style={{padding:40}}>Loading package...</div>
  return (
    <main>
      <section style={{padding:24}}>
        <div className="container">
          <h2>{pkg.title}</h2>
          <img src={pkg.image} alt={pkg.title} style={{maxWidth:720,width:'100%',borderRadius:8}}/>
          <p style={{marginTop:12}}>{pkg.description}</p>
          <div style={{marginTop:12}}><strong>Price:</strong> ${pkg.price}</div>
        </div>
      </section>
    </main>
  )
}
