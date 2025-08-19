import React from 'react'

function Footer() {
    return (
        <div>
            {/* footer section */}
            <section className="py-8 md:py-14 bg-black">
                <div className="container">
                    <div className="grid grid-cols-4 gap-5">
                        <div className="col-span-4 sm:col-span-2 lg:col-span-1">
                            {/* logo */}
                            <div className="logo">
                                <a href="">
                                    <span className="text-3xl font-medium text-white">Arefins Store</span>
                                </a>
                            </div>
                            {/* logo end */}
                            <p className="text-xs text-gray-400 mt-4 mb-1">Customer Supports:</p>
                            <p className="text-lg text-gray-100">(629) 555-0129</p>
                            <p className="text-base text-gray-400 my-4">4517 Washington Ave. Manchester, Kentucky 39495</p>
                            <p className="text-md text-gray-100">info@arefins-store.com</p>
                        </div>

                        <div className="col-span-4 sm:col-span-2 lg:col-span-1">
                            <p className="text-white text-base uppercase mb-1">Menu</p>
                            <ul className="mb-2">
                                <li><a href="#" className="text-gray-400 capitalize">shop</a></li>
                                <li><a href="#" className="text-gray-400 capitalize">shopping cart</a></li>
                                <li><a href="#" className="text-gray-400 capitalize">wish list</a></li>
                                <li><a href="#" className="text-gray-400 capitalize">compare</a></li>
                                <li><a href="#" className="text-gray-400 capitalize">track order</a></li>
                                <li><a href="#" className="text-gray-400 capitalize">customer help</a></li>
                                <li><a href="#" className="text-gray-400 capitalize">about us</a></li>
                            </ul>
                        </div>

                        <div className="col-span-4 sm:col-span-2 lg:col-span-1">
                            <p className="text-white text-base uppercase mb-1">download app</p>
                            <div className="flex space-x-4 py-4 px-8 bg-gray-800 mt-5 rounded">
                                <img src="img/footer-images/google-play-store.png" alt="" className="w-10 h-10" />
                                    <div className="">
                                        <p className="text-gray-400">Get it now</p>
                                        <p className="capitalize text-white">google play</p>
                                    </div>
                            </div>

                            <div className="flex space-x-4 py-4 px-8 bg-gray-800 mt-5 rounded">
                                <img src="img/footer-images/apple-store.png" alt="" className="w-10 h-10" />
                                    <div className="">
                                        <p className="text-gray-400">Get it now</p>
                                        <p className="capitalize text-white">google play</p>
                                    </div>
                            </div>
                        </div>

                        <div className="col-span-4 sm:col-span-2 lg:col-span-1">
                            <p className="text-white text-base uppercase mb-1">popular tags</p>
                            <ul>
                                <ul className="flex flex-wrap space-x-2">
                                    <li className="my-2 ml-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Game</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Macbook</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">iPhone</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">SSD</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">TV</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Asus Laptops</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Graphics Card</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Power Bank</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Smart TV</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Speaker</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Tablet</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Microwave</a>
                                    </li>
                                    <li className="my-2">
                                        <a href="#" className="text-sm text-white border border-gray-700 p-1">Samsung</a>
                                    </li>
                                </ul>


                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            {/* footer section end */}
        </div>
    )
}

export default Footer