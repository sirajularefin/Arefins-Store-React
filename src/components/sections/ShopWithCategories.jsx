import React from 'react'
import CategoryCard from '../category/CategoryCard'
import categoryData from '../../data/categoryData'

function ShopWithCategories() {
    const categories = categoryData.map(category => <CategoryCard key={category.id} category={category} />);
    return (
        <div>
            <section className="py-8 md:py-14">
                <div className="container">
                    {/* section title*/}
                    <h2 className="capitalize font-medium text-xl sm:text-3xl text-center mb-5 sm:mb-10">
                        shop with categories
                    </h2>
                    {/* categories */}
                    <div className="grid grid-cols-6 gap-2 xl:gap-5">
                        {categories}
                    </div>
                    {/* categories end */}
                </div>
            </section>

        </div>
    )
}

export default ShopWithCategories