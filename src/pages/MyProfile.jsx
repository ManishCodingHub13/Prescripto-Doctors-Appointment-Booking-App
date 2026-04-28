import React, { useState } from 'react'
import { assets } from '../assets/assets'

const MyProfile = () => {

    const [userData, setUserData] = useState({
        name: 'Edward Vincent',
        image: assets.profile_pic,
        email: 'richardjameswap@gmail.com',
        phone: '+1 123 456 7890',
        address: {
            line1: '57th Cross, Richmond',
            line2: 'Circle, Church Road, London'
        },
        gender: 'Male',
        dob: '2000-01-20'
    });

    const [isEdit, setIsEdit] = useState(false);

    return (
        <div className='max-w-lg flex flex-col gap-4 text-sm text-neutral-700'>

            <img className='w-36 rounded-lg object-cover' src={userData.image} alt="" />

            {
                isEdit
                    ? <input
                        className='bg-gray-50 border rounded px-2 py-1 text-lg font-medium max-w-56 h-9 mt-2'
                        type="text"
                        value={userData.name}
                        onChange={(e) => setUserData(prev => ({ ...prev, name: e.target.value }))}
                    />
                    : <p className='font-medium text-xl text-neutral-800 mt-2'>{userData.name}</p>
            }

            <hr className='border-gray-300' />

            {/* Contact Info */}
            <div>
                <p className='text-neutral-500 underline mb-3'>CONTACT INFORMATION</p>

                <div className="grid grid-cols-[1fr_2fr] gap-y-3 gap-x-4 items-start">

                    <p className='font-medium'>Email:</p>
                    <p className='text-blue-500 break-all'>{userData.email}</p>

                    <p className='font-medium'>Phone:</p>
                    {
                        isEdit
                            ? <input
                                className='bg-gray-100 border rounded px-2 py-1 text-sm max-w-44'
                                type="text"
                                value={userData.phone}
                                onChange={(e) => setUserData(prev => ({ ...prev, phone: e.target.value }))}
                            />
                            : <p className='text-blue-500'>{userData.phone}</p>
                    }

                    <p className='font-medium'>Address:</p>
                    {
                        isEdit
                            ? <div className='flex flex-col gap-2'>
                                <input
                                    className='bg-gray-50 border rounded px-2 text-xs h-8 w-full'
                                    type="text"
                                    value={userData.address.line1}
                                    onChange={(e) =>
                                        setUserData(prev => ({
                                            ...prev,
                                            address: { ...prev.address, line1: e.target.value }
                                        }))
                                    }
                                />
                                <input
                                    className='bg-gray-50 border rounded px-2 text-xs h-8 w-full'
                                    type="text"
                                    value={userData.address.line2}
                                    onChange={(e) =>
                                        setUserData(prev => ({
                                            ...prev,
                                            address: { ...prev.address, line2: e.target.value }
                                        }))
                                    }
                                />
                            </div>
                            : <p className='text-gray-500'>
                                {userData.address.line1}
                                <br />
                                {userData.address.line2}
                            </p>
                    }
                </div>
            </div>

            <hr className='border-gray-300' />

            {/* Basic Info */}
            <div>
                <p className='text-neutral-500 underline mb-3'>BASIC INFORMATION</p>

                <div className="grid grid-cols-[1fr_2fr] gap-y-3 gap-x-4 items-center">

                    <p className='font-medium'>Gender:</p>
                    {
                        isEdit
                            ? <select
                                className='bg-gray-100 border rounded px-2 text-xs h-8 w-20'
                                value={userData.gender}
                                onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))}
                            >
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                            </select>
                            : <p className='text-gray-500'>{userData.gender}</p>
                    }

                    <p className='font-medium'>Birthday:</p>
                    {
                        isEdit
                            ? <input
                                className='bg-gray-100 border rounded px-2 text-xs h-8 w-28'
                                type="date"
                                value={userData.dob}
                                onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))}
                            />
                            : <p className='text-gray-500'>{userData.dob}</p>
                    }

                </div>
            </div>

            <div className="mt-6">
                {
                    isEdit
                        ? <button
                            className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all'
                            onClick={() => setIsEdit(false)}
                        >
                            Save Information
                        </button>
                        : <button
                            className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all'
                            onClick={() => setIsEdit(true)}
                        >
                            Edit
                        </button>
                }
            </div>

        </div>
    )
}

export default MyProfile