import Faqs from '@/components/landing/Faqs'
import Footer from '@/components/landing/Footer'
import Header from '@/components/landing/Header'
import LandingHero from '@/components/landing/LandingHero'
import Testimonials from '@/components/landing/Testimonials'
import React, { useEffect } from 'react'

const Home = () => {

  const user = {
    type: 'patient'
  }

  useEffect(() => {
    if (user?.type === 'doctor') {
      window.location.href = "/doctor/dashboard"
    }
  }, [user])



  if (user?.type === 'doctor') {
    return null
  }

  return (
    <div className='min-h-screen bg-white'>
      <Header showDashboardNav={false} />

      <div className='pt-16'>
        <LandingHero />
        <Testimonials />
        <Faqs />
        <Footer />
      </div>

    </div>
  )
}

export default Home
