import React from 'react'
import Header from '../common/Header'
import Hero from '../sections/Hero'
import Features from '../sections/Features'
import Footer from '../common/Footer'
import Navbar from '../common/Navbar'
import FlashSale from '../sections/FlashSale'
import ShopWithCategories from '../sections/ShopWithCategories'
import RecommendedForYou from '../sections/RecommendedForYou'
import DoubleBannerSection from '../sections/DoubleBannerSection'
import LatestArrivals from '../sections/LatestArrivals'
import FullBanner from '../sections/FullBanner'



function Home() {
    return (
        <div>
            <Header />
            <Navbar />
            <Hero />
            <Features />
            <FlashSale />
            <ShopWithCategories />
            <RecommendedForYou />
            <DoubleBannerSection />
            <LatestArrivals />
            <FullBanner />
            <Footer />
        </div>
    )
}

export default Home