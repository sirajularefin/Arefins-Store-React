import React from 'react'

function Features() {
  return (
    <div>
         {/* features section */}
    <section id="features-aria" className="pb-8 md:pb-14">
        <div className="container">
            <div className="grid grid-cols-4 mt-5 bg-white shadow-sm">
                {/* single feature */}
                <div
                    className="col-span-4 sm:col-span-2 md:col-span-1 flex space-x-2 lg:space-x-4 justify-center px-2 py-3 border">
                    <img src="img/feature_icon/Package.png" alt="" className="w-6 h-6 lg:w-9 lg:h-9 xl:w-10 xl:h-10" />
                    <div>
                        <h2 className="uppercase text-xs lg:text-sm font-medium text-gray-800">fastest
                            delivery</h2>
                        <p className="capitalize text-xs lg:text-sm font-normal text-gray-500">delivery in 24/H</p>
                    </div>
                </div>
                {/* single feature */}
                <div
                    className="col-span-4 sm:col-span-2 md:col-span-1  flex space-x-2 lg:space-x-4 justify-center px-2 py-3 border">
                    <img src="img/feature_icon/Trophy.png" alt="" className="w-6 h-6 lg:w-9 lg:h-9 xl:w-10 xl:h-10" />
                    <div>
                        <h2 className="uppercase text-xs lg:text-sm font-medium text-gray-800">24 hours return
                        </h2>
                        <p className="capitalize text-xs lg:text-sm font-normal text-gray-500">money-back guarantee</p>
                    </div>
                </div>
                {/* single feature */}
                <div
                    className="col-span-4 sm:col-span-2 md:col-span-1  flex space-x-2 lg:space-x-4 justify-center px-2 py-3 border">
                    <img src="img/feature_icon/CreditCard.png" alt="" className="w-6 h-6 lg:w-9 lg:h-9 xl:w-10 xl:h-10" />
                    <div>
                        <h2 className="uppercase text-xs lg:text-sm font-medium text-gray-800">secure payment
                        </h2>
                        <p className="capitalize text-xs lg:text-sm font-normal text-gray-500">Your money is safe</p>
                    </div>
                </div>
                {/* single feature */}
                <div
                    className="col-span-4 sm:col-span-2 md:col-span-1  flex space-x-2 lg:space-x-4 justify-center px-2 py-3 border">
                    <img src="img/feature_icon/Headphones.png" alt="" className="w-6 h-6 lg:w-9 lg:h-9 xl:w-10 xl:h-10" />
                    <div>
                        <h2 className="uppercase text-xs lg:text-sm font-medium text-gray-800">support 24/7
                        </h2>
                        <p className="capitalize text-xs lg:text-sm font-normal text-gray-500">Live contact/message</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
    {/* features section end */}
    </div>
  )
}

export default Features