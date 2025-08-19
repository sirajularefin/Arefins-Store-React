import React from 'react';
import { register } from 'swiper/element/bundle';
import ProductCard from '../product/ProductCard';
import productData from '../../data/ProductData';
// register Swiper custom elements
register();

function RecommendedForYou() {
  const recommendedProductsData = productData.filter(product => product.recommendedForUser);
  const recommendedProduct = recommendedProductsData.map(product => <swiper-slide><ProductCard key={product.id} product={product} /></swiper-slide>);

  return (
    <div>
      <section id="best-deal" className="py-8 md:py-14">
        <div className="container relative">
          {/*  heading */}
          <div className="flex justify-between py-5">
            {/* section title */}
            <h2 className="capitalize font-medium text-xl sm:text-3xl">
              recommended for you
            </h2>
            {/* section title end */}
            {/* browse all button */}
            <a
              href=""
              className="capitalize text-sm sm:text-base font-medium text-black"
            >
              <div className="flex">
                <p>browse all</p>
                <i className="fa-solid fa-angle-right leading-[23px] ml-2" />
              </div>
            </a>
            {/* browse all button end */}
          </div>
          {/* heading end */}
          {/* product */}
          {/* Swiper Slider */}
          <swiper-container
            className="swiper-2"
            pagination="true"
            navigation-next-el=".custom-next-button-2"
            navigation-prev-el=".custom-prev-button-2"
            pagination-dynamic-bullets="true"
            pagination-el='.swiper-pagination-2'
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
             {recommendedProduct}  {/* swiper slide included with flashSaleProduct */}
            {/* swiper slide end*/}
          </swiper-container>
          {/* Navigation buttons */}
          <div className="custom-prev-button custom-prev-button-2 text-2xl">
            <i className="fa-solid fa-angle-left leading-[23px] ml-2" />
          </div>
          <div className="custom-next-button custom-next-button-2 text-2xl">
            <i className="fa-solid fa-angle-right leading-[23px] ml-2" />
          </div>
          {/* Navigation buttons end */}
          {/* swiper pagination */}
          <div className='w-full flex items-center justify-center mt-5'>
          <div className="swiper-pagination-2"></div>
          </div>
          
          {/* Swiper Slider end */}
          {/* product end */}
        </div>
      </section>
    </div>
  )
}

export default RecommendedForYou