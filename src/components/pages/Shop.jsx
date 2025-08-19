import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import Navbar from '../common/Navbar'
import BreadCrumbs from '../sections/BreadCrumbs'
import ProductGallery from '../sections/ProductGallery'



function Shop() {
    return (
        <>
            <Header />
            <Navbar />
            <BreadCrumbs />
            <ProductGallery />
            <Footer />
        </>
    )
}

export default Shop