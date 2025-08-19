npm install swiper



import React, { useEffect } from 'react';
import SwiperCore, { Navigation, Autoplay } from 'swiper';
import 'swiper/swiper-bundle.min.css';
import './custom-swiper-styles.css';

SwiperCore.use([Navigation, Autoplay]);

function MySwiper() {
  useEffect(() => {
    const swiper = new SwiperCore('.mySwiper', {
      slidesPerView: 1,
      spaceBetween: 10,
      navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
      },
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      breakpoints: {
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
      },
    });

    return () => {
      swiper.destroy(true, true);
    };
  }, []);

  return (
    <div className="product-wrapper relative">
      <div className="swiper mySwiper">
        <div className="swiper-wrapper">
          <div className="swiper-slide">
            <div>Product 1</div>
          </div>
          <div className="swiper-slide">
            <div>Product 2</div>
          </div>
          {/* Add more product slides here */}
        </div>
      </div>
      <div className="swiper-button-next text-2xl">
        <i className="fa-solid fa-angle-right leading-[23px] ml-2"></i>
      </div>
      <div className="swiper-button-prev text-2xl">
        <i className="fa-solid fa-angle-left leading-[23px] ml-2"></i>
      </div>
    </div>
  );
}

export default MySwiper;





/* Styles for navigation buttons */
.swiper-button-prev:after,
.swiper-button-next:after {
  display: none;
}

.swiper-button-prev,
.swiper-button-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: #000000;
  background-color: rgba(255, 92, 71, 0.548);
  height: 40px;
  width: 40px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 10;
  box-shadow: #000;
}

.swiper-button-prev {
  left: 0;
}

.swiper-button-next {
  right: -0px;
}



//by react slick
npm install react-slick slick-carousel


import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import './custom-slick-styles.css';

function MySlickSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <Slider {...settings}>
      <div>
        <div>Product 1</div>
      </div>
      <div>
        <div>Product 2</div>
      </div>
      {/* Add more product slides here */}
    </Slider>
  );
}

export default MySlickSlider;




/* Styles for navigation buttons */
.slick-prev:before,
.slick-next:before {
  display: none;
}

.slick-prev,
.slick-next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  color: #000000;
  background-color: rgba(255, 92, 71, 0.548);
  height: 40px;
  width: 40px;
  border-radius: 50%;
  cursor: pointer;
  z-index: 10;
  box-shadow: #000;
}

.slick-prev {
  left: 0;
}

.slick-next {
  right: -0px;
}






