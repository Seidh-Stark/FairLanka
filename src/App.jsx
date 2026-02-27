import React, { Suspense, lazy } from 'react'
import { Routes, Route, NavLink } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ScrollToTop from './utils/ScrollToTop'
import WhatsAppButton from './components/WhatsAppButton'

const Home = lazy(() => import('./pages/Home'))
const About = lazy(() => import('./pages/About'))
const Destinations = lazy(() => import('./pages/Destinations'))
const Activities = lazy(() => import('./pages/Activities'))
const DayTours = lazy(() => import('./pages/DayTours'))
const Packages = lazy(() => import('./pages/Packages'))
const PackageDetails = lazy(() => import('./pages/PackageDetails'))

export default function App(){
  return (
    <div>
      <Navbar />
      <ScrollToTop />
      <Suspense fallback={<div style={{padding:40}}>Loading…</div>}>
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/about' element={<About/>} />
          <Route path='/destinations' element={<Destinations/>} />
          <Route path='/activities' element={<Activities/>} />
          <Route path='/day-tours' element={<DayTours/>} />
          <Route path='/packages' element={<Packages/>} />
          <Route path='/packages/:id' element={<PackageDetails/>} />
        </Routes>
      </Suspense>
      <Footer />
      <WhatsAppButton />
    </div>
  )
}
