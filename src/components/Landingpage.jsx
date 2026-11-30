import React from 'react'
import { Link } from 'react-router-dom';

const Landingpage = () => {
  return (
    <div className="bg-gray-50 min-w-full">

        <nav className="flex items-center justify-between px-8 shadow-sm bg-white mt-2">
            <div className="flex text-center items-center gap-3">
                <span className="h-15 w-15 bg-green-600 justify-center flex items-center p-6 rounded-full m-2 text-white text-4xl font-bold">S</span>
                <div>
                <h2 className=" text-gray-800 text-2xl font-bold">My school</h2>
                <p className="text-sm text-gray-600">Inspiring Curiosity Growing minds</p>
                </div>
            </div>

            <div className="items-center gap-6 flex text-gray-700 font-medium">
                <Link to="/">Home</Link>
                <Link to="/">About</Link>
                <Link to="/">Contact us</Link>
            </div>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 bg-gray-200 p-8 items-center gap-8">
            <div>
                <p>Inspiring a lifelong love of learning</p>
            </div>

            <div className="flex justify-center md:justify-end">
                <img src="s.png" alt="" className="rounded-md"/>
            </div>
        </div>
    </div>
  )
}

export default Landingpage