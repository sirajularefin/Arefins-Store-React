import React from 'react';

function ProductCard({ product }) {
    const { title, price, rating, image, labels } = product;

    return (
        <div>
            <div className="border border-gray-200 rounded-md bg-white group shadow-md">
                {/* product image*/}
                <div className="relative border rounded-tl-md rounded-tr-md  bg-gray-100">
                    <img src={image} alt={title} className="mx-auto" />
                    <div className="absolute inset-0 w-full h-full flex flex-col justify-between bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 rounded-tl-md rounded-tr-md transition">
                        <div className="text-center mt-5">
                            <a href="#" className="uppercase bg-primary p-1 text-white text-sm rounded-md">Buy Now</a>
                        </div>
                        <div className="mt-0 align-bottom  bg-gray-900 py-1 rounded-bl-md rounded-br-md text-white text-center">
                            <a href="#">Quick View</a>
                        </div>
                    </div>
                    {/* bubble */}
                    {labels && labels.includes("hot") && (
                        <p className="uppercase px-2 py-1 bg-red-500 absolute rounded-sm text-white text-sm font-medium inline-block left-0 top-0">hot</p>
                    )}
                    {/* bubble end*/}
                </div>
                {/* product image end*/}

                {/* product content*/}
                <div className="px-3">
                    <a href="productDetail.html">
                        <h3 className="text-base sm:text-md lg:text-lg truncate-lines-2 text-ggray-80000 font-medium mt-3 mb-1 sm:mb-3">
                            {title}
                        </h3>
                    </a>
                    <div className="mb-1 sm:mb-3">
                        <div className="rating rating-xs sm:rating-sm lg:rating-sm">
                            {[...Array(5)].map((_, index) => (
                                <input key={index} type="radio" name={`rating-${product.id}`} className={`mask mask-star-2 bg-yellow-400 ${index < rating.average ? 'checked' : ''}`} readOnly />
                            ))}
                            <p className="text-xs sm:text-sm ml-2">({rating.totalReviews})</p>
                        </div>
                    </div>

                    <p className=" font-medium">
                        <span className="line-through text-gray-400 text-sm sm:text-base">${price.original}</span>
                        <span className="text-sky-400 font-medium ml-3 text-sm sm:text-base">${price.discounted}</span>
                    </p>
                </div>
                {/* Button */}
                <div className="bg-orange-500 rounded-bl-md rounded-br-md mt-2 sm:mt-3">
                    <button className="mx-auto py-[7px] sm:py-[10px] block text-center">
                        <div className="flex items-center space-x-1">
                            <img src="img/button-icons/ShoppingCartSimple.png" alt="" />
                            <p className="uppercase text-xs sm:text-sm text-white font-medium">
                                add to cart
                            </p>
                        </div>
                    </button>
                </div>
                {/* Button End */}

                {/* product content end*/}
            </div>
            <div>
                <h2>{title}</h2>
            </div>
        </div>
    );
}

export default ProductCard;
