import React from 'react'

function SideBar() {
    return (
        <div>
            <div className="border rounded-sm p-5 shadow-sm hidden lg:block">
                <div className="divide-y-[1px] divide-gray-200">
                    {/* category filter */}
                    <div className="pb-4">
                        <h3 className="uppercase text-xl font-medium">categories</h3>
                        <div className="py-2">
                            <div className="space-y-2 text-gray-800">
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input
                                        type="checkbox"
                                        name=""
                                        id="cat-1"
                                        className="ppearance-none border border-gray-300 rounded-sm checked:border-blue-500 checked:bg-blue-500"
                                    />
                                    <label htmlFor="cat-1" className="capitalize text-md">
                                        electronic devices
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="cat-2" />
                                    <label htmlFor="cat-2" className="capitalize text-md">
                                        computer laptop
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="cat-3" />
                                    <label htmlFor="cat-3" className="capitalize text-md">
                                        computer &amp; laptop
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="cat-4" />
                                    <label htmlFor="cat-4" className="capitalize text-md">
                                        smart phone
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="cat-5" />
                                    <label htmlFor="cat-5" className="capitalize text-md">
                                        head phone
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="cat-6" />
                                    <label htmlFor="cat-6" className="capitalize text-md">
                                        mobile accessories
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="cat-7" />
                                    <label htmlFor="cat-7" className="capitalize text-md">
                                        gaming console
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="cat-7" />
                                    <label htmlFor="cat-7" className="capitalize text-md">
                                        camera &amp; photo
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="cat-8" />
                                    <label htmlFor="cat-8" className="capitalize text-md">
                                        watches
                                    </label>
                                </div>
                                {/* single category end */}
                            </div>
                        </div>
                    </div>
                    {/* category filter end */}
                    {/* price filter */}
                    <div className="py-4">
                        <h3 className="uppercase text-xl font-medium">price range</h3>
                        {/* range slider*/}
                        <div className="py-6">
                            <div className="range_container">
                                <div className="sliders_control">
                                    <input
                                        id="fromSlider"
                                        type="range"
                                        defaultValue={20}
                                        min={0}
                                        max={100}
                                    />
                                    <input
                                        id="toSlider"
                                        type="range"
                                        defaultValue={70}
                                        min={0}
                                        max={100}
                                    />
                                </div>
                                <div className="form_control">
                                    <div className="form_control_container">
                                        <div className="form_control_container__time">Min</div>
                                        <input
                                            className="form_control_container__time__input"
                                            type="number"
                                            id="fromInput"
                                            defaultValue={10}
                                            min={0}
                                            max={100}
                                        />
                                    </div>
                                    <div className="form_control_container">
                                        <div className="form_control_container__time">Max</div>
                                        <input
                                            className="form_control_container__time__input"
                                            type="number"
                                            id="toInput"
                                            defaultValue={30}
                                            min={0}
                                            max={100}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* range slider end*/}
                        {/* price range list*/}
                        <div className="py-1">
                            <div className="space-y-2">
                                {/* single price */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="price-1" />
                                    <label htmlFor="brand-1" className="capitalize text-md">
                                        all price
                                    </label>
                                </div>
                                {/* single price end */}
                                {/* single price */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="price-2" />
                                    <label htmlFor="brand-2" className="capitalize text-md">
                                        uder $20
                                    </label>
                                </div>
                                {/* single price end */}
                                {/* single price */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="price-3" />
                                    <label htmlFor="brand-3" className="capitalize text-md">
                                        $20 to 100$
                                    </label>
                                </div>
                                {/* single price end */}
                                {/* single price */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="price-4" />
                                    <label htmlFor="brand-4" className="capitalize text-md">
                                        $100 to $300
                                    </label>
                                </div>
                                {/* single price end */}
                                {/* single price */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="price-5" />
                                    <label htmlFor="brand-5" className="capitalize text-md">
                                        $300 to $500
                                    </label>
                                </div>
                                {/* single price end */}
                                {/* single price */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="price-6" />
                                    <label htmlFor="brand-6" className="capitalize text-md">
                                        $500 to $1000
                                    </label>
                                </div>
                                {/* single price end */}
                                {/* single price */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="price-6" />
                                    <label htmlFor="brand-6" className="capitalize text-md">
                                        $1000 to $10000
                                    </label>
                                </div>
                                {/* single price end */}
                            </div>
                        </div>
                        {/* price range list end*/}
                    </div>
                    {/* price filter end */}
                    {/* brand filter */}
                    <div className="py-4">
                        <h3 className="uppercase text-xl font-medium">brands</h3>
                        <div className="py-2">
                            <div className="space-y-2">
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="brand-1" />
                                    <label htmlFor="brand-1" className="capitalize text-md">
                                        apple
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="brand-2" />
                                    <label htmlFor="brand-2" className="capitalize text-md">
                                        samsung
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="brand-3" />
                                    <label htmlFor="brand-3" className="capitalize text-md">
                                        google pixel
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="brand-4" />
                                    <label htmlFor="brand-4" className="capitalize text-md">
                                        sony
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="brand-5" />
                                    <label htmlFor="brand-5" className="capitalize text-md">
                                        walton
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="brand-6" />
                                    <label htmlFor="brand-6" className="capitalize text-md">
                                        huawei
                                    </label>
                                </div>
                                {/* single category end */}
                                {/* single category */}
                                <div className="flex space-x-3">
                                    <input type="checkbox" name="" id="brand-7" />
                                    <label htmlFor="brand-7" className="capitalize text-md">
                                        xiaomi
                                    </label>
                                </div>
                                {/* single category end */}
                            </div>
                        </div>
                    </div>
                    {/* brand filter end */}
                </div>
            </div>
        </div>
    )
}

export default SideBar