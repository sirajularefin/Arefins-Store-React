import React from 'react'

function FullBanner() {
  return (
    <div>
        <section className="py-8 md:py-14">
  <div className="container">
    {/* banner */}
    <div className="grid grid-cols-2 bg-orange-100 md:h-[290px]:] shadow-sm border rounded-sm lg:h-[298px] xl:h-[295px] p-8">
      {/* description */}
      <div className="col-span-2 sm:col-span-1 order-2 sm:order-1">
        <p className="uppercase text-xs sm:text-sm bg-sky-400 rounded-sm  text-white px-2 py-1 hidden sm:inline-block">
          introducing
        </p>
        <h3 className="capitalize text-center sm:text-left font-medium text-2xl my-3">
          new apple <br /> homepod mini
        </h3>
        <p className="text-base text-center sm:text-left text-gray-600">
          Apple M1 Max Chip. 32GB Unified <br />
          Memory, 1TB SSD Storage{" "}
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
          src="img/product-detail/apple macbook m2 1.png"
          alt=""
          className=" max-w-36 sm:max-w-52 mx-auto"
        />
      </div>
    </div>
    {/* banner end */}
  </div>
</section>

    </div>
  )
}

export default FullBanner