import React from 'react'

function BreadCrumbs() {
    return (
        <>
            <section className="bg-gray-100">
                <div className="container">
                    {/* breadcrumbs*/}
                    <div className="text-sm breadcrumbs">
                        <ul>
                            <li>
                                <a>
                                    <i className="fa-solid fa-house mr-1 text-gray-600" />
                                    Home
                                </a>{" "}
                            </li>
                            <li>
                                <a>Documents </a>
                            </li>
                            <li>
                                <a>Documents </a>
                            </li>
                        </ul>
                    </div>
                    {/* breadcrumbs end*/}
                </div>
            </section>
        </>
    )
}

export default BreadCrumbs