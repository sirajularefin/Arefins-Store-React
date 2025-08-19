import React from 'react';
import { register } from 'swiper/element/bundle';
register(); // register Swiper custom elements

function LatestArrivals() {

    return (
        <div>
             {/* Swiper Slider */}
             <swiper-container
                        className="swiper-2"
                        pagination="true"
                        navigation-next-el=".custom-next-button-3"
                        navigation-prev-el=".custom-prev-button-3"
                        pagination-dynamic-bullets="true"
                        pagination-el='.swiper-pagination-3'
                        autoplay-delay="2000"
                        autoplay-disable-on-interaction="false"
                        breakpoints={
                            JSON.stringify({

                                320: {
                                    slidesPerView: 2,
                                    spaceBetween: 5,
                                },
                                480: {
                                    slidesPerView: 2,
                                    spaceBetween: 10,
                                },
                                640: {
                                    slidesPerView: 3,
                                    spaceBetween: 10,
                                },
                                768: {
                                    slidesPerView: 3,
                                    spaceBetween: 15,
                                },
                                1024: {
                                    slidesPerView: 4,
                                    spaceBetween: 20,
                                },
                            })
                        }>

                        {/* swiper slide*/}
                        <swiper-slide>

                        </swiper-slide>
                        {/* swiper slide end*/}

                    </swiper-container>

                    {/* swiper pagination */}
                    <div className='w-full flex items-center justify-center mt-5'>
                        <div className="swiper-pagination-3"></div>
                    </div>
                    {/* Swiper Slider end */}
        </div>
    )
}

export default LatestArrivals