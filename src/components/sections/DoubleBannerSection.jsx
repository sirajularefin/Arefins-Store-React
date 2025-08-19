import React from 'react'

function DoubleBannerSection() {
  return (
    <div>
        <section className="py-8 md:py-14">
  <div className="container">
    <div className="grid grid-cols-2 gap-5">
      <div className="col-span-2 lg:col-span-1">
        {/* banner left */}
        <div className="grid grid-cols-2 bg-white border rounded-sm shadow-sm lg:h-[350px] xl:h-[320px] p-8">
          {/* description */}
          <div className="col-span-2 sm:col-span-1 order-2 sm:order-1">
            <p className="uppercase text-xs sm:text-sm bg-sky-400 rounded-sm  text-white px-2 py-1 hidden sm:inline-block">
              introducing
            </p>
            <h3 className="capitalize text-center sm:text-left font-medium text-2xl my-3">
              new apple <br />
              homepod mini
            </h3>
            <p className="text-base text-center sm:text-left text-gray-600">
              Jam-packed with innovation, <br />
              HomePod mini delivers <br />
              unexpectedly.
            </p>
            <div className="text-center sm:text-left">
              {/* button */}
              <a
                href="#"
                className="bg-orange-500 uppercase rounded-sm px-2 sm:px-6 py-2 sm:py-3 text-xs sm:text-base font-medium inline-block mt-5 text-white"
              >
                shop now
              </a>
              {/* button end */}
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1 order-1 sm:order-2">
            <div className="text-center block sm:hidden mb-5">
              <p className="uppercase text-xs sm:text-sm bg-sky-400 rounded-sm  text-white px-2 py-1 inline-block">
                introducing
              </p>
            </div>
            {/* image */}
            <img
              src="img/banner/homepod-mini.png"
              alt=""
              className=" max-w-36 sm:max-w-52 mx-auto"
            />
          </div>
        </div>
        {/* banner left end */}
      </div>
      <div className="col-span-2 lg:col-span-1">
        {/* banner right */}
        <div className="grid grid-cols-2 bg-black rounded-sm shadow-sm lg:h-[350px] xl:h-[320px] p-8">
          {/* description */}
          <div className="col-span-2 sm:col-span-1 order-2 sm:order-1">
            <p className="uppercase text-xs sm:text-sm bg-yellow-300 rounded-sm  text-black px-2 py-1 hidden sm:inline-block">
              introducing
            </p>
            <h3 className="capitalize text-center text-white sm:text-left font-medium text-2xl my-3">
              Xiaomi Mi 11 Ultra <br /> 12GB+256GB
            </h3>
            <p className="text-base text-center sm:text-left text-gray-400">
              *Data provided by <br /> internal laboratories. <br /> Industry
              measurment.
            </p>
            <div className="text-center sm:text-left">
              {/* button */}
              <a
                href="#"
                className="bg-orange-500 uppercase rounded-sm px-2 sm:px-6 py-2 sm:py-3 text-xs sm:text-base font-medium inline-block mt-5 text-white"
              >
                shop now
              </a>
              {/* button end */}
            </div>
          </div>
          <div className="col-span-2 sm:col-span-1 order-1 sm:order-2">
            <div className="text-center block sm:hidden mb-5">
              <p className="uppercase text-xs sm:text-sm bg-yellow-300 rounded-sm  text-black px-2 py-1 inline-block">
                introducing
              </p>
            </div>
            {/* image */}
            <img
              src="img/banner/mi11.png"
              alt=""
              className=" max-w-36 sm:max-w-52 mx-auto"
            />
          </div>
        </div>
        {/* banner right end */}
      </div>
    </div>
  </div>
</section>

    </div>
  )
}

export default DoubleBannerSection