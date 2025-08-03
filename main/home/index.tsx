import React from 'react'

import Banner from "../../components/Banner"
import Footer from "../../components/Footer"
import Header from '@/components/Navbar'
import ResidencySlider from '@/components/residencySlider'
import ContactUs from '@/components/ContactUs'
import CallToAction from '@/components/CallToAction'
import PakistanNews from '@/components/PakistanNews'




const Home = () => {
  return (
    <>
    <Header/>
    <Banner/>
    <PakistanNews/>
    <ResidencySlider/>
    <ContactUs/>
    <CallToAction/>
    <Footer/>

  
    </>
  )
}

export default Home