import React from 'react'
import Banner from '../product/Banner'
import { register } from 'swiper/element/bundle';
register(); // register Swiper custom elements


function Hero() {
    return (
        <div>
            <section id="hero-aria" className="">
                <div className="sm:container">
                    <div className="grid grid-cols-5 sm:mt-4 rounded-sm bg-white shadow-sm">
                        <div className="col-span-1 hidden lg:block">
                            {/* categories */}
                            <div className="w-full text-gray-800 left-0 top-full divide-y divide-gray-300 divide-dashed">
                                <a href="" className="flex items-centr px-6 py-3 hover:bg-white transition">
                                    <div className="w-5 flex items-center justify-center">
                                        <i className="fa-solid fa-laptop"></i>
                                    </div>
                                    <span className="ml-4  text-md">Laptop</span>
                                </a>
                                <a href="" className="flex items-center px-6 py-3 hover:bg-white transition">
                                    <div className="w-5 flex items-center justify-center">
                                        <i className="fa-solid fa-mobile-screen-button"></i>
                                    </div>
                                    <span className="ml-4  text-md">Smart Phone</span>
                                </a>
                                <a href="" className="flex items-center px-6 py-3 hover:bg-white transition">
                                    <div className="w-5 flex items-center justify-center">
                                        <i className="fa-solid fa-camera"></i>
                                    </div>
                                    <span className="ml-4  text-md">Camera</span>
                                </a>
                                <a href="" className="flex items-center px-6 py-3 hover:bg-white transition">
                                    <div className="w-5 flex items-center justify-center">
                                        <i className="fa-solid fa-tv"></i>
                                    </div>
                                    <span className="ml-4  text-md">TV</span>
                                </a>
                                <a href="" className="flex items-center px-6 py-3 hover:bg-white transition">
                                    <div className="w-5 flex items-center justify-center">
                                        <i className="fa-solid fa-gamepad"></i>
                                    </div>
                                    <span className="ml-4  text-md">Gaming</span>
                                </a>
                                <a href="" className="flex items-center px-6 py-3 hover:bg-white transition">
                                    <div className="w-5 flex items-center justify-center">
                                        <i className="fa-solid fa-computer-mouse"></i>
                                    </div>
                                    <span className="ml-4  text-md">Accessories</span>
                                </a>
                                <a href="" className="flex items-center px-6 py-3 hover:bg-white transition">
                                    <div className="w-5 flex items-center justify-center">
                                        <i className="fa-solid fa-headphones"></i>
                                    </div>
                                    <span className="ml-4  text-md">Head Phone</span>
                                </a>
                                <a href="" className="flex items-center px-6 py-3 hover:bg-white transition">
                                    <div className="w-5 flex items-center justify-center">
                                        <i className="fa-solid fa-desktop"></i>
                                    </div>
                                    <span className="ml-4  text-md">Monitor</span>
                                </a>
                            </div>
                            {/* categories end */}
                        </div>
                        <div className="col-span-5 lg:col-span-4">
                            {/* Swiper Slider */}
                            <swiper-container
                                className="swiper-banner"
                                speed="900"
                                autoplay-delay="3000"
                                autoplay-disable-on-interaction="false"
                                >

                                {/* swiper slide*/}
                                <swiper-slide>
                                    <Banner />
                                </swiper-slide>
                                <swiper-slide>
                                    <Banner />
                                </swiper-slide>
                                <swiper-slide>
                                    <Banner />
                                </swiper-slide>
                                {/* swiper slide end*/}

                            </swiper-container>
                        </div>

                    </div>

                </div>

                {/* features */}

                {/* features end */}
    </section >
       
    </div >
  )
}

export default Hero