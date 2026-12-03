import React from 'react'
import Hero from '../components/Hero'
import LatestComeback from '../components/homepage/LatestComeback'
import LatestUpdate from '../components/homepage/LatestUpdate'
import AlbumsSection from '../components/AlbumsSection'
import Members from '../components/Members/MembersSection'
import Footer from '../components/Footer'

const HomePage = () => {
  return (
    <div className='min-h-screen'>

      <Hero />
      <LatestComeback />
      <LatestUpdate />
      <AlbumsSection />
      <Members />
      <Footer />

    </div>
  )
}

export default HomePage
