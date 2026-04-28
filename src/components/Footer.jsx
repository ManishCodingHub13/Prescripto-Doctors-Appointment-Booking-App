import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <div className='md:mx-10'>
            <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">

                {/* ----- Left Section ----- */}
                <div className="">
                    <img src={assets.logo} alt="" className='mb-5 w-40' />
                    <p className='w-full md:w-2/3 text-gray-600 leading-6'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat pariatur praesentium aspernatur quaerat consequuntur reprehenderit alias distinctio eum, dicta eaque quis nesciunt eligendi aut adipisci? In vitae cupiditate repellendus veritatis!</p>
                </div>

                {/* ----- Center Section ----- */}
                <div className="">
                    <p className='text-xl font-medium mb-5'>COMPANY</p>
                    <ul className='flex flex-col gap-2 text-gray-600'>
                        <li>Home</li>
                        <li>About us</li>
                        <li>Contact us</li>
                        <li>Privacy policy</li>
                    </ul>
                </div>

                {/* ----- Right Section ----- */}
                <div className="">
                    <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
                    <ul className="flex flex-col gap-2 text-gray-600">
                        <li>+1-212-456-7890</li>
                        <li>manishdarshan2013@gmail.com</li>
                    </ul>
                </div>

            </div>
            {/* ------ Copy Right Div ------ */}
            <div className="">
                <hr />
                <p className='py-5 text-sm text-center'>Copyright © 2024 GreatStack - All Right Reserved.</p>
            </div>
        </div>
    )
}

export default Footer