import React from 'react'

function CategoryCard({category}) {
    const { title, image } = category;
    return (
            <div className="col-span-3 sm:col-span-2 md:col-span-1">
                <div className="border h-[120px] sm:h-[148px] lg:h-[138px] xl:h-[160px] p-3 rounded-md flex flex-col justify-center items-center bg-white shadow-sm">
                    <img
                        src={image}
                        alt="Computer & Laptop"
                        className="mx-auto h-20 w-20"
                    />
                    <p className="capitalize text-center xl:text-base text-xs">
                       {title}
                    </p>
                </div>
            </div>
    )
}

export default CategoryCard