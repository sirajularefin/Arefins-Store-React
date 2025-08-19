import React from 'react'

function Banner () {
    return (
        <div
        className="flex items-center bg-purple-100 px-3 py-6 sm:px-5 sm:py-6 md:px-8 md:py-10 lg:px-10  lg:h-[439px] xl:h-[391px]">
        <div className="grid grid-cols-2">
            <div className="col-span-1">
                <p className="uppercase font-medium text-xs sm:text-sm mb-2 text-green-400">the Next-Gen
                    excellence</p>
                <h2 className="capitalize text-xl sm:text-3xl md:text-5xl">iPhone 14 Pro</h2>
                <p
                    className="text-xs  sm:text-sm md:text-lg text-gray-600 font-normal mb-4 sm:mb-8 mt-2 sm:mt-5">
                    Get Up to 20%
                    Discount and
                    0%
                    Interest EMI on Your Next iPhone Purchase Today!
                </p>
                {/* button */}
                <a href="#"
                    className="bg-purple-500 uppercase rounded-sm px-2 sm:px-6 py-2 sm:py-3 text-xs sm:text-base font-medium text-white">shop
                    now</a>
                {/* button end */}
            </div>
            {/* image */}
            <div className="col-span-1 w-full">
                <img src="img/hero/iphone-14.png"
                    className="max-w-28 sm:max-w-48 md:max-w-56 flex items-center mx-auto" alt="" />
            </div>
            {/* image end */}
        </div>
    </div>
    )
}

export default Banner