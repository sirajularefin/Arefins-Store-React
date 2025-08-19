import React, { useState } from 'react';
import SideBar from '../product/SideBar';
import SearchAndSort from '../product/SearchAndSort';
import productData from '../../data/ProductData';
import ProductGrid from '../product/ProductGrid';

function ProductGallery() {
  const products = productData;

  return (
    <div>
      <section className="bg-white mt-5 py-5">
        <div className="container">
          <div className="grid grid-cols-4 gap-5 bg-white ">
            <div className="col-span-1">
              <SideBar />
            </div>
            <div className="col-span-4 lg:col-span-3">
              <SearchAndSort />
              {/* Pass productData to ProductGrid */}
              <ProductGrid data={products} itemsPerPage={9} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductGallery;
