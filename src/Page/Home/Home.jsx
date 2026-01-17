import React from 'react'
import Hero from './Sections/Hero'
import HowItWorks from './Sections/HowItWorks'
import OurServices from './Sections/Services'
import BrandMarquee from './Sections/BrandMarquee'
import Features from './Sections/Feature'
import MerchantBanner from './Sections/MerchantBanner'

const Home = () => {
  return (
    <div>
        <Hero></Hero>
        <HowItWorks></HowItWorks>
        <OurServices></OurServices>
        <BrandMarquee></BrandMarquee>
        <Features></Features>
        <MerchantBanner></MerchantBanner>
    </div>
  )
}

export default Home