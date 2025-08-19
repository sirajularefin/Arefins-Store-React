import React, { useState } from 'react';
import CardItem from './ProductCard';
import ProductCard from './ProductCard';

const ProductGrid = ({ data, itemsPerPage }) => {
    const [currentPage, setCurrentPage] = useState(1);

    // Calculate the total number of pages
    const totalPages = Math.ceil(data.length / itemsPerPage);

    // Get the current items to display based on the current page
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = data.slice(indexOfFirstItem, indexOfLastItem);

    // Handle changing the page
    const handlePageChange = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const handlePrevious = () => {
        if (currentPage > 1) {
            handlePageChange(currentPage - 1); // Updated to use handlePageChange
        }
    };

    const handleNext = () => {
        if (currentPage < totalPages) {
            handlePageChange(currentPage + 1); // Updated to use handlePageChange
        }
    };

    return (
        <div>
            <div className="grid grid-cols-2 sm:grid-cols-3 py-8 gap-5">
                {/* Display current items */}
                {currentItems.map((item) => (
                    <ProductCard key={item.id} product={item} />
                ))}
            </div>
            <div className="row">
                {/* Pagination buttons */}
                <div className='w-full flex flex-col items-center mb-5'>
                        <div className="pagination flex px-1 rounded-md">
                                <button className="cursor-pointer border border-gray-300 px-2 py-1 rounded-l-md" onClick={handlePrevious} disabled={currentPage === 1}>Previous</button>

                            {Array.from({ length: totalPages }, (_, index) => (
                                <button key={index}
                                    className={`cursor-pointer border border-gray-300 px-2 py-1 ${(index + 1) === currentPage ? "active bg-sky-500 border border-sky-500 text-white" : ""}`}
                                    onClick={() => handlePageChange(index + 1)}
                                >
                                    {index + 1}
                                </button>
                            ))}

                                <button className="cursor-pointer border border-gray-300 px-2 py-1 rounded-r-md" onClick={handleNext} disabled={currentPage === totalPages}>Next</button>
                           
                        </div>
                </div>
            </div>
        </div>
    );
};

export default ProductGrid;
