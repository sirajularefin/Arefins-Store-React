import React from 'react'

function Header() {
  return (
    <div>
         {/* header */}
    <header className="bg-gray-950 text-white">
        {/* header top */}
        <div className="hidden lg:block header-top border-b border-gray-100 border-opacity-25">
            <div className="container flex justify-between py-5">
                <div>
                    <h2 className="capitalize text-sm">welcome to arefins online ecommerce store</h2>
                </div>
                <div className="flex gap-3">
                    <p className="text-sm">follow us:</p>
                    <a href="#" className="hover:text-gray-500">
                        <i className="fab fa-facebook"></i>
                    </a>

                    <a href="#" className="hover:text-gray-500">
                        <i className="fab fa-twitter"></i>
                    </a>

                    <a href="#" className="hover:text-gray-500">
                        <i className="fab fa-instagram"></i>
                    </a>

                    <a href="#" className="hover:text-gray-500">
                        <i className="fab fa-pinterest"></i>
                    </a>

                    <a href="#" className="hover:text-gray-500">
                        <i className="fab fa-youtube"></i>
                    </a>

                </div>
            </div>
        </div>

        {/* header top end */}
        {/* header */}
        <div className="container py-4">
            <div className="header flex space-x-5 my-1 justify-between">
                {/* logo */}
                <div className="logo">
                    <a href="/">
                        <span className=" text-lg sm:text-2xl md:text-3xl font-semibold">Arefins Store</span>
                    </a>
                </div>
                {/* logo end */}

                {/* search bar*/}
                <div
                    className="hidden lg:block search-bar max-w-full bg-white overflow-hidden rounded-md px-2 space-x-5 lg:space-x-28 xl:space-x-80 flex justify-between">
                    <input type="search" name="" placeholder="Search in Arefins Store" id=""
                        className="focus:outline-none  text-gray-700 md:ml-3 md:py-2"/>
                    <button type="submit"><i
                            className="fas fa-search text-orange-500 text-xl px-2 py-2 rounded-md"></i></button>
                </div>
                {/* search bar end*/}

                {/* icons */}
                <div className="icons flex space-x-7">

                    {/* Wish list*/}
                    <div className="flex items-center space-x-4">
                        <a href="" className="text-center text-white hover:text-primary transition relative">
                            <div className="text-2xl">
                                <i className="far fa-heart"></i>
                            </div>
                            <div className="text-xs leading-3">Wish List</div>
                            <span
                                className="absolute right-0 top-0 w-4 h-4 rounded-full flex items-center justify-center bg-orange-500 text-white text-xs">8</span>
                        </a>
                    </div>
                    {/* Cart */}
                    <div className="flex items-center space-x-4">
                        <a href="" className="text-center text-white hover:text-primary transition relative">
                            <div className="text-2xl">
                                <i className="fa fa-shopping-cart"></i>
                            </div>
                            <div className="text-xs leading-3">Cart</div>
                            <span
                                className="absolute left-5 top-0 w-4 h-4 rounded-full flex items-center justify-center bg-orange-500 text-white text-xs">8</span>
                        </a>
                    </div>
                    {/* Account*/}
                    <div className="flex items-center space-x-4">
                        <a href="" className="text-center text-white hover:text-primary transition relative">
                            <div className="text-2xl">
                                <i className="far fa-user"></i>
                            </div>
                            <div className="text-xs leading-3">Account</div>
                        </a>
                    </div>

                    {/* icons end*/}

                    {/* Hamburger Icon for mobile menu */}
                    <div className="items-center">
                        <button id="menu-btn" className="block hamburger lg:hidden focus:outline-none text-white">
                            <span className="hamburger-top"></span>
                            <span className="hamburger-middle"></span>
                            <span className="hamburger-bottom"></span>
                        </button>
                    </div>
                    {/* Hamburger Icon for mobile menu end */}
                </div>

                {/* Mobile Menu */}
                <div className="lg:hidden">
                    <div id="menu"
                        className="absolute flex-col items-center hidden self-end py-8 mt-10 space-y-6 font-bold text-accentColor bg-white sm:w-auto sm:self-center left-6 right-6 rounded-md drop-shadow-md">

                        <a href="#">Product</a>

                        <a href="#">about</a>
                        <a href="#">pricing</a>
                        <a href="#">contact</a>
                        <a href="#">buy nfts</a>
                    </div>
                </div>
            </div>
        </div>
        {/* header end */}
    </header>
    {/* header end */}
    </div>
  )
}

export default Header