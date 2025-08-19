import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
    return (
        <div>
            {/* navbar */}
            <nav id="navbar" className="hidden lg:block border-b border-gray-400 border-opacity-25 bg-white">
                <div className="container">
                    <div className="grid grid-cols-5 py-3">
                        {/* all categories */}
                        <div className="col-span-1 items-center cursor-pointer py-1 lg:px-8 lg:py-2 bg-gray-100 border">
                            <span>
                                <i className="fas fa-bars"></i>
                            </span>
                            <span className="capitalize ml-2 text-black font-medium">all categories</span>
                        </div>
                        {/* all categories end */}

                        {/* Nav Menu*/}
                        <div className="col-span-4 flex items-center justify-between pl-10">
                            {/* Menu */}
                            <div className="">
                                <ul className="flex items-center text-gray-900 font-medium capitalize space-x-2 lg:space-x-6">
                                    <li><Link to="/">Home</Link></li>
                                    <li> <Link to="/shop">Shop</Link></li>
                                    <li><a href="services.html">Track Order</a></li>
                                    <li><a href="portfolio.html">Customer Support</a></li>
                                    <li><a href="gallery.html">About Us</a></li>
                                    <li><a href="contact.html">Contact</a></li>
                                </ul>
                            </div>
                            {/* Register button*/}
                            <div>
                                <a href="#" className="text-black hover:text-white transition">Login/Register</a>
                            </div>
                        </div>
                        {/* nav menu end */}

                    </div>
                </div>
            </nav>
            {/* navbar */}
        </div>
    )
}

export default Navbar