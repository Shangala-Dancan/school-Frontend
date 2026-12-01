import React from 'react'
import { Link } from 'react-router-dom';

const Landingpage = () => {


  return (
    <div className="bg-gray-50 min-w-full">
        <div className="bg-gradient-to-br from-blue-500 via-purple to-pink-500 grid grid-cols-1 md:grid-cols-2 md:bg-gradient-to-r from-blue-800 via-purple-500 to-pink-500 p-8 items-center gap-8">
            <div>
                <p className="text-white">Inspiring a lifelong love of learning</p>
                <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">Education is the foundation of a brighter future</h1>
                <p className="text-gray-50 mt-6 text-lg leading-relaxed">We provide a supportive learning environment where students discover their potential, develop their skills and grow into tomorrow's leaders.</p>

                <div className="flex gap-5 mt-8">
                    <Link to="/about" className="bg-green-500 hover:bg-green-800 text-white rounded-md px-5 py-2">Discover More</Link>
                    <Link to="/login" className="border border-green-500 text-gray-50 rounded-md px-5 py-2 hover:bg-blue-800">Get Started</Link>
                </div>
            </div>

            <div className="flex justify-center md:justify-end relative">
                <img src="s.png" alt="" className="rounded-md"/>
                <div className="absolute inset-0 rounded-md bg-gradient-to-r from-purple-500  via-transparent to-transparent"></div>
                <div className="absolute inset-0 rounded-md bg-gradient-to-t  from-purple-500 via-transparent to-transparent"></div>
            
            
            </div>
        </div>

        <div className="mt-8 p-8 grid grid-cols-1 md:grid-cols-4">
            <div className="items-center justify-center flex flex-col border rounded-md p-4 shadow m-4">
                <span className="bg-green-600 h-14 w-14 rounded-full p-6 flex justify-center items-center text-white text-3xl font-bold">E</span>
                <h2 className="text-2xl font-semibold text-gray-700">Experienced teachers</h2>
                <p className="text-sm text-gray-500">Qualify educators who cares</p>
            </div>

            <div className="items-center justify-center flex flex-col border rounded-md p-4 shadow m-4">
                <span className="bg-green-600 h-14 w-14 rounded-full p-6 flex justify-center items-center text-white text-3xl font-bold">M</span>
                <h2 className="text-2xl font-semibold text-gray-700">Mordern Learning</h2>
                <p className="text-sm text-gray-500">Interactive and engaging lessons</p>
            </div>

            <div className="items-center justify-center flex flex-col border rounded-md p-4 shadow m-4">
                <span className="bg-green-600 h-14 w-14 rounded-full p-6 flex justify-center items-center text-white text-3xl font-bold">S</span>
                <h2 className="text-2xl font-semibold text-gray-700">Safe Environment</h2>
                <p className="text-sm text-gray-500">Secure environment for your child</p>
            </div>

            <div className="items-center justify-center flex flex-col border rounded-md p-4 shadow m-4">
                <span className="bg-green-600 h-14 w-14 rounded-full p-6 flex justify-center items-center text-white text-3xl font-bold">C</span>
                <h2 className="text-2xl font-semibold text-gray-700">Creative Development</h2>
                <p className="text-sm text-gray-500">Encoranging Imagination and growth</p>
            </div>
        </div>

        <div>
            
        </div>
    </div>
  )
}

export default Landingpage