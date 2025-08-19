import React from 'react'

function SearchAndSort() {
  return (
    <div>
         <div className="grid grid-cols-2 justify-between">
                {/* search */}
                <div className="col-span-2 sm:col-span-1 grid justify-center sm:block">
                  <div className="flex justify-between border py-2 px-3 w-[260px] md:w-[350px]">
                    <input
                      type="search"
                      name=""
                      placeholder="search for anything"
                      id=""
                      className="focus:outline-none"
                    />
                    <button type="submit">
                      <i className="fa-solid fa-magnifying-glass" />
                    </button>
                  </div>
                </div>
                {/* search end */}
                {/* sort by */}
                <div className="col-span-2 sm:col-span-1 grid justify-center sm:justify-end mt-5 sm:mt-0">
                  <div className="flex space-x-3">
                    <p className="leading-10">Sort by:</p>
                    <select name="" id="" className="bg-white border px-3 py-2">
                      <option>Default sorting</option>
                      <option>Price low-high</option>
                      <option>Price high-low</option>
                      <option>Latest product</option>
                    </select>
                  </div>
                </div>
                {/* sort by end */}
              </div>
    </div>
  )
}

export default SearchAndSort