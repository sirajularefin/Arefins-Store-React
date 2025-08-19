import React, { useState } from 'react';
import CountdownTimer from '../widgets/CountdownTimer';
import { pictures } from '../../data/pictures';
import ProductCard from '../product/ProductCard';
import { register } from 'swiper/element/bundle';
import productData from './../../data/ProductData';
// register Swiper custom elements
register();

function FlashSale() {
  const flashSaleProductsData = productData.filter(product => product.isFlashSale);
  const flashSaleProduct = flashSaleProductsData.map(product => <swiper-slide><ProductCard key={product.id} product={product} /></swiper-slide>);

  return (
    <div>
      <section id="best-deal" className="py-8 md:py-14">
        <div className="container relative">
          {/* heading */}
          <h2 className="capitalize font-medium text-xl sm:text-3xl">flash sale</h2>
          <p className="pt-4 text-lg">Ending in</p>
          <div className="flex justify-between pb-8 pt-2">
            {/* count down start*/}
            <CountdownTimer />
            {/* count down start end*/}

            {/* browse all button */}
            <a href="" className="capitalize text-sm sm:text-base font-medium text-black">
              <div className="flex">
                <p>browse all</p>
                <i className="fa-solid fa-angle-right leading-[23px] ml-2"></i>
              </div>
            </a>
            {/* browse all button end */}
          </div>
          {/* heading end */}

          {/* product */}
          {/* Swiper Slider */}
          <swiper-container
            className="swiper-1"
            pagination="true"
            navigation-next-el=".custom-next-button-1"
            navigation-prev-el=".custom-prev-button-1"
            pagination-dynamic-bullets="true"
            pagination-el='.swiper-pagination-1'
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
            {flashSaleProduct}  {/* swiper slide included with flashSaleProduct */}
            {/* swiper slide end*/}

          </swiper-container>
          {/* Navigation buttons */}
          <div className="custom-prev-button custom-prev-button-1 text-2xl">
            <i className="fa-solid fa-angle-left leading-[23px] ml-2" />
          </div>
          <div className="custom-next-button custom-next-button-1 text-2xl">
            <i className="fa-solid fa-angle-right leading-[23px] ml-2" />
          </div>
          {/* Navigation buttons end */}
          {/* swiper pagination */}
          <div className='w-full flex items-center justify-center mt-5'>
            <div className="swiper-pagination-1"></div>
          </div>
          {/* Swiper Slider end */}
          {/* product end */}
        </div>
      </section>
    </div>
  )
}

export default FlashSale