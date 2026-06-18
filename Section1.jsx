import React from 'react'

const Section1 = () => {
    return (
        <>



            <section className="w-ful grid gap-12 bg-gray-100 scrollbar-none">

                <div className=' mt-10 text-center'>
                    <h1 className='text-6xl'>Endless entertainment.</h1>
                </div>

                <div
                    className="
                                flex
                                gap-5
                                overflow-x-auto
                                snap-x
                                snap-mandatory
                                scroll-smooth
                                px-4
                                scrollbar-hide
                               "
                >
                    <div className="snap-center shrink-0 w-[90vw] md:w-[1000px]">
                        <img
                            src="/img_scroll_1.jpeg"
                            alt=""
                            className="w-full h-[500px] object-cover "
                        />
                    </div>

                    <div className="snap-center shrink-0 w-[90vw] md:w-[1000px]">
                        <img
                            src="/img_scroll_2.jpg"
                            alt=""
                            className="w-full h-[500px] object-cover"
                        />
                    </div>

                    <div className="snap-center shrink-0 w-[90vw] md:w-[1000px]">
                        <img
                            src="/img_scroll_3.jpeg"
                            alt=""
                            className="w-full h-[500px] object-cover "
                        />
                    </div>

                    <div className="snap-center shrink-0 w-[90vw] md:w-[1000px]">
                        <img
                            src="/img_scroll_4.jpg"
                            alt=""
                            className="w-full h-[500px] object-cover "
                        />
                    </div>
                    <div className="snap-center shrink-0 w-[90vw] md:w-[1000px]">
                        <img
                            src="/img_scroll_5.jpg"
                            alt=""
                            className="w-full h-[500px] object-cover "
                        />
                    </div>
                    <div className="snap-center shrink-0 w-[90vw] md:w-[1000px]">
                        <img
                            src="/img_scroll_6.jpg"
                            alt=""
                            className="w-full h-[500px] object-cover "
                        />
                    </div>
                </div>
            </section>
        </>
    )
}

export default Section1;