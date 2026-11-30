import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Landingpage = () => {

    const [openMenu,setOPenMenu]=useState(false)
  return (
    <div className="bg-gray-50 min-w-full">

        <nav className="flex relative items-center justify-between px-8 shadow-sm bg-white mt-2">
            <div className="flex text-center items-center gap-3">
                <span className="h-15 w-15 bg-green-600 justify-center flex items-center p-6 rounded-full m-2 text-white text-4xl font-bold">S</span>
                <div>
                <h2 className=" text-gray-800 text-2xl font-bold">My school</h2>
                <p className="text-sm text-gray-600">Inspiring Curiosity Growing minds</p>
                </div>
            </div>

            <div className="hidden md:flex items-center gap-6  text-gray-700 font-medium">
                <Link to="/" >Home</Link>
                <Link to="/" >About</Link>
                <Link to="/" >Contact us</Link>
            </div>

            <button onClick={()=>setOPenMenu(!openMenu)} className="text-gray-800 text-3xl md:hidden"><i className={` bi ${openMenu? "bi-x-lg": "bi-list"}`}></i></button>

            {openMenu&&(
                <div className="absolute top-full left-0 w-full flex flex-col p-6 gap-4 shadow-md bg-white md:hidden z-50">
                <Link to="/" onClick={()=>setOPenMenu(false)}>Home</Link>
                <Link to="/" onClick={()=>setOPenMenu(false)}>About</Link>
                <Link to="/" onClick={()=>setOPenMenu(false)}>Contact us</Link>
                </div>
            )}
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 bg-gray-200 p-8 items-center gap-8">
            <div>
                <p>Inspiring a lifelong love of learning</p>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">Education is the foundation of a brighter future</h1>
                <p className="text-gray-600 mt-6 text-lg leading-relaxed">We provide a supportive learning environment where students discover their potential, develop their skills and grow into tomorrow's leaders.</p>

                <div className="flex gap-5 mt-8">
                    <Link className="bg-green-500 text-white rounded-md px-5 py-2">Discover More</Link>
                    <Link className="border border-green-500 text-white rounded-md px-5 py-2">Get Started</Link>
                </div>
            </div>

            <div className="flex justify-center md:justify-end">
                <img src="s.png" alt="" className="rounded-md"/>
            </div>
        </div>
    </div>
  )
}

export default Landingpage