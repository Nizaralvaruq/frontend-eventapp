import React from 'react'

const hero = () => {

     return (
        <section className="flex items-center flex-col 
        justify-between bg-[url('/image/footbal.jpg')] 
        bg-cover text-sm text-gray-800 max-md:px-4 text-center h-196.25">
            

            {/* HERO CONTENT */}
            <div className='flex flex-col items-center justify-center h-full'>
                <h1 className='text-4xl text-white md:text-[40px]'>What do you want to create?</h1>
                <p className='text-base mt-6 text-white'>Create something amazing with one simple message.</p>
                <button className='max-md:hidden cursor-pointer mt-12 px-6 py-2 bg-white hover:bg-white/50 transition active:scale-95 rounded-full border'>
                    Get Started
                </button>
            </div>
        </section>
    );
}

export default hero