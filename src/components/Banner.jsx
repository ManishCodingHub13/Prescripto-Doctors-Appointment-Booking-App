import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Banner = () => {

    const navigate = useNavigate();

    return (
        <div className='flex flex-col lg:flex-row bg-primary rounded-lg px-6 sm:px-10 md:px-14 lg:px-12 my-20 mx-4 sm:mx-6 md:mx-10 overflow-hidden'>
            
            {/* -------- Left Side -------- */}
            <div className="w-full flex-1 py-10 sm:py-12 md:py-16 lg:py-24 flex flex-col justify-center items-center text-center lg:items-start lg:text-left">
                
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-semibold text-white max-w-xl">
                    <p>Book Appointment</p>
                    <p className='mt-4'>With 100+ Trusted Doctors</p>
                </div>

                <button
                    onClick={() => {
                        navigate('/login');
                        scrollTo(0, 0);
                    }}
                    className="bg-white text-sm sm:text-base text-gray-600 px-8 py-3 rounded-full mt-6 hover:scale-105 transition-all"
                >
                    Create Account
                </button>

            </div>

            {/* -------- Right Side -------- */}
            <div className="hidden lg:block lg:w-1/2 relative min-h-80">
                <img
                    className='w-full absolute bottom-0 right-0 max-w-md'
                    src={assets.appointment_img}
                    alt=""
                />
            </div>

        </div>
    )
}

export default Banner