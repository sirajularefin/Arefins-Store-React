import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import Navbar from '../common/Navbar'
import BreadCrumbs from '../sections/BreadCrumbs'
import { useParams } from 'react-router-dom'
import productData from '../../data/ProductData'

function ProductDetail() {
    const { id } = useParams(); // Get the product ID from the URL parameter
    const product = productData.find(item => item.id === parseInt(id));
    const { title, price, rating, image, labels } = product;
    console.log(image);

    if (!product) {
        return <div>Product not found.</div>;
    }
    else {
        return (
            <div>
                <Header />
                <Navbar />
                <BreadCrumbs />
                <section>
                    <div className="container py-4">
                        <div className="grid grid-cols-2 gap-5">
                            {/* product image*/}
                            <div className="col-span-2 lg:col-span-1">

                                <div className="border bg-gray-100">
                                    <img src={image} alt="" />
                                </div>

                                <div className="grid grid-cols-5 gap-3 mt-3">
                                    <div className="col-span-1 border bg-gray-100">
                                        <img
                                            src="img/product-detail/apple macbook m2 1.png"
                                            alt=""
                                            className="cursor-pointer w-full"
                                        />
                                    </div>
                                    <div className="col-span-1 border bg-gray-100">
                                        <img
                                            src="img/product-detail/apple macbook m2 1.png"
                                            alt=""
                                            className="cursor-pointer w-full"
                                        />
                                    </div>
                                    <div className="col-span-1 border bg-gray-100">
                                        <img
                                            src="img/product-detail/apple macbook m2 1.png"
                                            alt=""
                                            className="cursor-pointer w-full"
                                        />
                                    </div>
                                    <div className="col-span-1 border bg-gray-100">
                                        <img
                                            src="img/product-detail/apple macbook m2 1.png"
                                            alt=""
                                            className="cursor-pointer w-full"
                                        />
                                    </div>
                                    <div className="col-span-1 border bg-gray-100">
                                        <img
                                            src="img/product-detail/apple macbook m2 1.png"
                                            alt=""
                                            className="cursor-pointer w-full"
                                        />
                                    </div>
                                </div>
                            </div>
                            {/* product image end*/}
                            {/* product info wrapper*/}
                            <div className="col-span-2 lg:col-span-1">
                                <div>
                                    <h2 className="text-2xl">
                                        {title}
                                    </h2>
                                </div>
                                {/* rating*/}
                                <div className="my-5">
                                    <div className="rating rating-md">
                                        <input
                                            type="radio"
                                            name="rating-6"
                                            className="mask mask-star-2 bg-yellow-400"
                                        />
                                        <input
                                            type="radio"
                                            name="rating-6"
                                            className="mask mask-star-2 bg-yellow-400"
                                        />
                                        <input
                                            type="radio"
                                            name="rating-6"
                                            className="mask mask-star-2 bg-yellow-400"
                                        />
                                        <input
                                            type="radio"
                                            name="rating-6"
                                            className="mask mask-star-2 bg-yellow-400"
                                            defaultChecked=""
                                        />
                                        <input
                                            type="radio"
                                            name="rating-6"
                                            className="mask mask-star-2 bg-yellow-400"
                                        />
                                        <p className="ml-5 text-lg">83 reviews</p>
                                    </div>
                                </div>
                                {/* rating end*/}
                                <div className="space-y-2">
                                    <p className="text-gray-800 text-lg font-semibold">
                                        <span>Availability:</span>
                                        <span className="text-green-600 ml-1">In Stock</span>
                                    </p>
                                    <p className="text-gray-800 text-lg">
                                        <span className="font-semibold">Brand:</span>
                                        <span className="text-gray-700 ml-1">Apple</span>
                                    </p>
                                    <p className="text-gray-800 text-lg">
                                        <span className="font-semibold">Category:</span>
                                        <span className="text-gray-700 ml-1 capitalize">
                                            laptop &amp; computer
                                        </span>
                                    </p>
                                    <p className="text-gray-800 text-lg">
                                        <span className="font-semibold">SKU:</span>
                                        <span className="text-gray-700 ml-1">P58FF</span>
                                    </p>
                                </div>
                                <div className="flex items-center my-4 space-x-2">
                                    <span className="text-red-500 font-semibold text-2xl">$45</span>
                                    <span className="font-semibold text-lg text-gray-400 line-through">
                                        $55
                                    </span>
                                    <span className="bg-yellow-300 leading-4 p-2">20% OFF</span>
                                </div>
                                {/* short description */}
                                <p className=" text-gray-600">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim
                                    exercitationem quaerat excepturi labore blanditiis
                                </p>
                                {/* short description end */}
                                {/* size filter */}
                                {/* Size Filter */}
                                <div className="pt-5">
                                    <h3 className="text-xl text-gray-800 mb-3 capitalize font-medium">
                                        Size
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        {/* Single Size */}
                                        <div className="size-selector">
                                            <input type="radio" name="size" className="hidden" id="size-xs" />
                                            <label
                                                htmlFor="size-xs"
                                                className="text-xs border border-gray-200 rounded-sm h-6 w-6 flex items-center justify-center cursor-pointer shadow-sm"
                                            >
                                                XS
                                            </label>
                                        </div>
                                        {/* Single Size End */}
                                        {/* Single Size */}
                                        <div className="size-selector">
                                            <input type="radio" name="size" className="hidden" id="size-s" />
                                            <label
                                                htmlFor="size-s"
                                                className="text-xs border border-gray-200 rounded-sm h-6 w-6 flex items-center justify-center cursor-pointer shadow-sm"
                                            >
                                                S
                                            </label>
                                        </div>
                                        {/* Single Size End */}
                                        {/* Single Size */}
                                        <div className="size-selector">
                                            <input type="radio" name="size" className="hidden" id="size-m" />
                                            <label
                                                htmlFor="size-m"
                                                className="text-xs border border-gray-200 rounded-sm h-6 w-6 flex items-center justify-center cursor-pointer shadow-sm"
                                            >
                                                M
                                            </label>
                                        </div>
                                        {/* Single Size End */}
                                        {/* Single Size */}
                                        <div className="size-selector">
                                            <input type="radio" name="size" className="hidden" id="size-xl" />
                                            <label
                                                htmlFor="size-xl"
                                                className="text-xs border border-gray-200 rounded-sm h-6 w-6 flex items-center justify-center cursor-pointer shadow-sm"
                                            >
                                                XL
                                            </label>
                                        </div>
                                        {/* Single Size End */}
                                        {/* Single Size */}
                                        <div className="size-selector">
                                            <input
                                                type="radio"
                                                name="size"
                                                className="hidden"
                                                id="size-xxl"
                                            />
                                            <label
                                                htmlFor="size-xxl"
                                                className="text-xs border border-gray-200 rounded-sm h-6 w-6 flex items-center justify-center cursor-pointer shadow-sm"
                                            >
                                                XXL
                                            </label>
                                        </div>
                                        {/* Single Size End */}
                                    </div>
                                </div>
                                {/* Size Filter End */}
                                {/* Color Filter */}
                                <div className="pt-5">
                                    <h3 className="text-xl text-gray-800 mb-3 capitalize font-medium">
                                        Color
                                    </h3>
                                    <div className="flex items-center gap-2">
                                        {/* Single Color*/}
                                        <div className="color-selector">
                                            <input
                                                type="radio"
                                                name="color"
                                                className="hidden"
                                                id="color-red"
                                            />
                                            <label
                                                htmlFor="color-red"
                                                className="border border-gray-200 rounded-sm h-5 w-5 block cursor-pointer shadow-sm"
                                                style={{ backgroundColor: "#fc3d57" }}
                                            />
                                        </div>
                                        {/* Single Color End*/}
                                        {/* Single Color*/}
                                        <div className="color-selector">
                                            <input
                                                type="radio"
                                                name="color"
                                                className="hidden"
                                                id="color-red"
                                            />
                                            <label
                                                htmlFor="color-red"
                                                className="border border-gray-200 rounded-sm h-5 w-5 block cursor-pointer shadow-sm"
                                                style={{ backgroundColor: "#fff" }}
                                            />
                                        </div>
                                        {/* Single Color End*/}
                                        {/* Single Color*/}
                                        <div className="color-selector">
                                            <input
                                                type="radio"
                                                name="color"
                                                className="hidden"
                                                id="color-red"
                                            />
                                            <label
                                                htmlFor="color-red"
                                                className="border border-gray-200 rounded-sm h-5 w-5 block cursor-pointer shadow-sm"
                                                style={{ backgroundColor: "#000" }}
                                            />
                                        </div>
                                        {/* Single Color End*/}
                                    </div>
                                </div>
                                {/* Color Filter End */}
                                {/* Quantity */}
                                <div className="pt-5">
                                    <h3 className="text-xl text-gray-800 mb-3 capitalize font-medium">
                                        quantity
                                    </h3>
                                    <div className="flex border border-gray-300 divide-x divide-gray-300 w-max">
                                        <div className="h-8 w-8 text-2xl flex items-center justify-center cursor-pointer select-none">
                                            -
                                        </div>
                                        <div className="h-8 w-8 text-base flex items-center justify-center">
                                            4
                                        </div>
                                        <div className="h-8 w-8 text-2xl flex items-center justify-center cursor-pointer select-none">
                                            +
                                        </div>
                                    </div>
                                </div>
                                {/* Quantity end */}
                                {/* buttons */}
                                <div className="flex space-x-5 pt-4">
                                    {/* add to cart button */}
                                    <a
                                        href="#"
                                        className="bg-orange-500 uppercase rounded-sm px-2 sm:px-6 py-2 sm:py-3 text-xs sm:text-base font-semibold inline-block text-white"
                                    >
                                        add to cart
                                    </a>
                                    {/* add to cart button end */}
                                    {/* buy now button */}
                                    <a
                                        href="#"
                                        className="border border-orange-500 bg-white uppercase rounded-sm px-2 sm:px-6 py-2 sm:py-3 text-xs sm:text-base font-semibold inline-block text-orange-500"
                                    >
                                        buy now
                                    </a>
                                    {/* buy now button end */}
                                </div>
                                {/* buttons end */}
                                {/* add to wish list button and share product */}
                                <div className="flex pt-4 items-center space-x-5">
                                    {/* add to wish list button */}
                                    <a href="index.html">
                                        <div className="flex space-x-1 uppercase text-xs sm:text-base font-semibold text-orange-500 items-baseline">
                                            <i className="fa-regular fa-heart" />
                                            <p className=""> add to wishlist</p>
                                        </div>
                                    </a>
                                    {/* add to wish list button ends */}
                                    {/* share product */}
                                    <div className="flex space-x-2">
                                        <h3 className="text-xl">Share product:</h3>
                                        <div className="h-8 w-8 flex items-center justify-center border border-gray-800 rounded-full">
                                            <a href="#">
                                                <i className="fa-regular fa-copy" />
                                            </a>
                                        </div>
                                        <div className="h-8 w-8 bg-blue-800 text-white flex items-center justify-center rounded-full">
                                            <i className="fa-brands fa-facebook-f" />
                                        </div>
                                        <div className="h-8 w-8 bg-sky-500 text-white flex items-center justify-center rounded-full">
                                            <i className="fa-brands fa-twitter" />
                                        </div>
                                        <div className="h-8 w-8 bg-fuchsia-500 text-white flex items-center justify-center rounded-full">
                                            <i className="fa-brands fa-instagram" />
                                        </div>
                                    </div>
                                    {/* share product end */}
                                </div>
                                {/* add to wish list button and share product */}
                            </div>
                            {/* product info wrapper ends*/}
                        </div>
                        {/* product details */}
                        {/* product detail*/}
                        <div className="rounded border mx-auto my-10">
                            {/* Tabs */}
                            <ul
                                id="tabs"
                                className="inline-flex pt-2 px-1 w-full border-b bg-gray-200"
                            >
                                <li className="bg-white px-4 text-gray-800 font-semibold py-2 rounded-t border-t border-r border-l -mb-px">
                                    <a id="default-tab" href="#first">
                                        Product Info
                                    </a>
                                </li>
                                <li className="px-4 text-gray-800 font-semibold py-2 rounded-t">
                                    <a href="#second">Question &amp; Answer</a>
                                </li>
                                <li className="px-4 text-gray-800 font-semibold py-2 rounded-t">
                                    <a href="#third">Review (10)</a>
                                </li>
                            </ul>
                            {/* Tab Contents */}
                            <div id="tab-contents">
                                <div id="first" className="p-4">
                                    <div className="p-5">
                                        <p>
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Est nec
                                            condimentum lorem lacus. Lectus libero in vulputate quis massa
                                            nisl risus, libero ut. Morbi praesent ipsum sed morbi turpis sed.
                                            Amet sed fames fermentum, augue dignissim. Montes, velit velit eu
                                            gravida nibh in feugiat.
                                        </p>
                                        <br />
                                        <p>
                                            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Est nec
                                            condimentum lorem lacus. Lectus libero in vulputate quis massa
                                            nisl risus, libero ut. Morbi praesent ipsum sed morbi turpis sed.
                                            Amet sed fames fermentum, augue dignissim. Montes, velit velit eu
                                            gravida nibh in feugiat.
                                        </p>
                                    </div>
                                </div>
                                <div id="second" className="hidden p-4">
                                    <div className="p-5">
                                        <h3 className="text-xl">Question about this product (3)</h3>
                                        {/* chat */}
                                        <div className="divide-y">
                                            {/* single conversation */}
                                            <div className="space-y-2 py-4">
                                                {/* customer message*/}
                                                <div className="flex space-x-2">
                                                    {/* customer profile image */}
                                                    <div className="flex items-center">
                                                        <div className="w-10 h-10 flex items-center justify-center border rounded-full">
                                                            <i className="fa-solid fa-user" />
                                                        </div>
                                                    </div>
                                                    {/* customer profile image end */}
                                                    {/* customer text */}
                                                    <div>
                                                        <p className="text-lg">Any discount?</p>
                                                        <p className="text-xs text-gray-500">
                                                            Mushfiq R. - 2 April, 2024
                                                        </p>
                                                    </div>
                                                    {/* customer text end */}
                                                </div>
                                                {/* customer message end*/}
                                                {/* admin message*/}
                                                <div className="flex space-x-3">
                                                    {/* admin profile image */}
                                                    <div className="flex items-center">
                                                        <div className="w-10 h-10 flex items-center justify-center border rounded-full">
                                                            <i className="fa-solid fa-headphones" />
                                                        </div>
                                                    </div>
                                                    {/* admin profile image end */}
                                                    {/* admin text */}
                                                    <div>
                                                        <p className="text-lg">There is no discount sir</p>
                                                        <p className="text-xs text-gray-500">
                                                            Admin - 2 April, 2024
                                                        </p>
                                                    </div>
                                                    {/* admin text end */}
                                                </div>
                                                {/* admin message end*/}
                                            </div>
                                            {/* single conversation end */}
                                            {/* single conversation */}
                                            <div className="space-y-2 py-4">
                                                {/* customer message*/}
                                                <div className="flex space-x-2">
                                                    {/* customer profile image */}
                                                    <div className="flex items-center">
                                                        <div className="w-10 h-10 flex items-center justify-center border rounded-full">
                                                            <i className="fa-solid fa-user" />
                                                        </div>
                                                    </div>
                                                    {/* customer profile image end */}
                                                    {/* customer text */}
                                                    <div>
                                                        <p className="text-lg">Any discount?</p>
                                                        <p className="text-xs text-gray-500">
                                                            Mashrafi M. - 2 April, 2024
                                                        </p>
                                                    </div>
                                                    {/* customer text end */}
                                                </div>
                                                {/* customer message end*/}
                                                {/* admin message*/}
                                                <div className="flex space-x-3">
                                                    {/* admin profile image */}
                                                    <div className="flex items-center">
                                                        <div className="w-10 h-10 flex items-center justify-center border rounded-full">
                                                            <i className="fa-solid fa-headphones" />
                                                        </div>
                                                    </div>
                                                    {/* admin profile image end */}
                                                    {/* admin text */}
                                                    <div>
                                                        <p className="text-lg">There is no discount sir</p>
                                                        <p className="text-xs text-gray-500">
                                                            Admin - 2 April, 2024
                                                        </p>
                                                    </div>
                                                    {/* admin text end */}
                                                </div>
                                                {/* admin message end*/}
                                            </div>
                                            {/* single conversation end */}
                                        </div>
                                        {/* chat end */}
                                    </div>
                                </div>
                                <div id="third" className="hidden p-4">
                                    <div className="p-5">
                                        {/* rating progress */}
                                        <div className="grid grid-cols-2">
                                            <div className="col-span-1 grid grid-cols-3">
                                                <div className="col-span-1">
                                                    <div>
                                                        <p className="text-4xl mb-2">4.8/5</p>
                                                        {/* rating*/}
                                                        <div className="mb-2">
                                                            <div className="rating rating-xs sm:rating-sm lg:rating-sm">
                                                                <input
                                                                    type="radio"
                                                                    name="rating-4"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                    defaultChecked=""
                                                                />
                                                                <p className="text-xs sm:text-sm ml-2">(52,677)</p>
                                                            </div>
                                                        </div>
                                                        {/* rating end*/}
                                                        <p className="text-base">32 Ratings</p>
                                                    </div>
                                                </div>
                                                <div className="col-span-2">
                                                    <progress
                                                        className="progress bg-gray-200 w-56"
                                                        value={0}
                                                        max={100}
                                                    />
                                                    <progress
                                                        className="progress bg-gray-200 w-56"
                                                        value={10}
                                                        max={100}
                                                    />
                                                    <progress
                                                        className="progress bg-gray-200 w-56"
                                                        value={40}
                                                        max={100}
                                                    />
                                                    <progress
                                                        className="progress bg-gray-200 w-56"
                                                        value={70}
                                                        max={100}
                                                    />
                                                    <progress
                                                        className="progress bg-gray-200 w-56"
                                                        value={100}
                                                        max={100}
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* rating progress end */}
                                    {/* reviews */}
                                    <div>
                                        <div className="">
                                            {/* title */}
                                            <h3 className="text-xl mb-2">Product Reviews (3)</h3>
                                            {/* title end */}
                                            {/* review wrapper */}
                                            <div className="divide-y">
                                                {/* single review*/}
                                                <div className="flex space-x-5 py-5">
                                                    {/* image */}
                                                    <div className="h-[60px] w-[60px]">
                                                        <img
                                                            src="img/profile-photos/Rectangle 312.png"
                                                            alt=""
                                                            className="rounded-full"
                                                        />
                                                    </div>
                                                    {/* image end */}
                                                    <div>
                                                        <p className="text-lg mb-2">by Sakib A.</p>
                                                        {/* rating*/}
                                                        <div className="mb-2">
                                                            <div className="rating rating-xs sm:rating-sm lg:rating-sm">
                                                                <input
                                                                    type="radio"
                                                                    name="rating-4"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                    defaultChecked=""
                                                                />
                                                                <p className="text-xs sm:text-sm ml-2">(52,677)</p>
                                                            </div>
                                                        </div>
                                                        {/* rating end*/}
                                                        {/* date */}
                                                        <p className="text-sm mb-2">30 March, 2024</p>
                                                        {/* date end */}
                                                        {/* review text */}
                                                        <p className="text-base mb-2">
                                                            Lorem Ipsumin gravida nibh vel velit auctor aliquet.
                                                            Aenean sollicitudin, lorem quis bibendum auctor, nisi elit
                                                            consequat ipsum, nec sagittis sem nibh id elit. Duis sed
                                                            odio sit amet nibh vulputate
                                                        </p>
                                                        {/* review text end*/}
                                                        {/* review images*/}
                                                        <div className="flex space-x-2">
                                                            <img
                                                                src="img/hero/iphone-14.png"
                                                                alt=""
                                                                className="w-[100px] h-[100px]"
                                                            />
                                                            <img
                                                                src="img/hero/iphone-14.png"
                                                                alt=""
                                                                className="w-[100px] h-[100px]"
                                                            />
                                                            <img
                                                                src="img/hero/iphone-14.png"
                                                                alt=""
                                                                className="w-[100px] h-[100px]"
                                                            />
                                                        </div>
                                                        {/* review images*/}
                                                    </div>
                                                </div>
                                                {/* single review*/}
                                                {/* single review*/}
                                                <div className="flex space-x-5 py-5">
                                                    {/* image */}
                                                    <div className="h-[60px] w-[60px]">
                                                        <img
                                                            src="img/profile-photos/Rectangle 312.png"
                                                            alt=""
                                                            className="rounded-full"
                                                        />
                                                    </div>
                                                    {/* image end */}
                                                    <div>
                                                        <p className="text-lg mb-2">by Sakib A.</p>
                                                        {/* rating*/}
                                                        <div className="mb-2">
                                                            <div className="rating rating-xs sm:rating-sm lg:rating-sm">
                                                                <input
                                                                    type="radio"
                                                                    name="rating-4"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                    defaultChecked=""
                                                                />
                                                                <p className="text-xs sm:text-sm ml-2">(52,677)</p>
                                                            </div>
                                                        </div>
                                                        {/* rating end*/}
                                                        {/* date */}
                                                        <p className="text-sm mb-2">30 March, 2024</p>
                                                        {/* date end */}
                                                        {/* review text */}
                                                        <p className="text-base mb-2">
                                                            Lorem Ipsumin gravida nibh vel velit auctor aliquet.
                                                            Aenean sollicitudin, lorem quis bibendum auctor, nisi elit
                                                            consequat ipsum, nec sagittis sem nibh id elit. Duis sed
                                                            odio sit amet nibh vulputate
                                                        </p>
                                                        {/* review text end*/}
                                                        {/* review images*/}
                                                        <div className="flex space-x-2">
                                                            <img
                                                                src="img/hero/iphone-14.png"
                                                                alt=""
                                                                className="w-[100px] h-[100px]"
                                                            />
                                                            <img
                                                                src="img/hero/iphone-14.png"
                                                                alt=""
                                                                className="w-[100px] h-[100px]"
                                                            />
                                                            <img
                                                                src="img/hero/iphone-14.png"
                                                                alt=""
                                                                className="w-[100px] h-[100px]"
                                                            />
                                                        </div>
                                                        {/* review images*/}
                                                    </div>
                                                </div>
                                                {/* single review*/}
                                                {/* single review*/}
                                                <div className="flex space-x-5 py-5">
                                                    {/* image */}
                                                    <div className="h-[60px] w-[60px]">
                                                        <img
                                                            src="img/profile-photos/Rectangle 312.png"
                                                            alt=""
                                                            className="rounded-full"
                                                        />
                                                    </div>
                                                    {/* image end */}
                                                    <div>
                                                        <p className="text-lg mb-2">by Sakib A.</p>
                                                        {/* rating*/}
                                                        <div className="mb-2">
                                                            <div className="rating rating-xs sm:rating-sm lg:rating-sm">
                                                                <input
                                                                    type="radio"
                                                                    name="rating-4"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                />
                                                                <input
                                                                    type="radio"
                                                                    name="rating-6"
                                                                    className="mask mask-star-2 bg-yellow-400"
                                                                    defaultChecked=""
                                                                />
                                                                <p className="text-xs sm:text-sm ml-2">(52,677)</p>
                                                            </div>
                                                        </div>
                                                        {/* rating end*/}
                                                        {/* date */}
                                                        <p className="text-sm mb-2">30 March, 2024</p>
                                                        {/* date end */}
                                                        {/* review text */}
                                                        <p className="text-base mb-2">
                                                            Lorem Ipsumin gravida nibh vel velit auctor aliquet.
                                                            Aenean sollicitudin, lorem quis bibendum auctor, nisi elit
                                                            consequat ipsum, nec sagittis sem nibh id elit. Duis sed
                                                            odio sit amet nibh vulputate
                                                        </p>
                                                        {/* review text end*/}
                                                        {/* review images*/}
                                                        <div className="flex space-x-2">
                                                            <img
                                                                src="img/hero/iphone-14.png"
                                                                alt=""
                                                                className="w-[100px] h-[100px]"
                                                            />
                                                            <img
                                                                src="img/hero/iphone-14.png"
                                                                alt=""
                                                                className="w-[100px] h-[100px]"
                                                            />
                                                            <img
                                                                src="img/hero/iphone-14.png"
                                                                alt=""
                                                                className="w-[100px] h-[100px]"
                                                            />
                                                        </div>
                                                        {/* review images*/}
                                                    </div>
                                                </div>
                                                {/* single review*/}
                                            </div>
                                            {/* review wrapper */}
                                        </div>
                                        {/*single review end */}
                                    </div>
                                    {/* reviews end*/}
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* product detail end*/}
                    {/* product details end*/}
                </section>
                <Footer />
            </div>
        )
    }

}

export default ProductDetail