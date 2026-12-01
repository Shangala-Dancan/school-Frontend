import React, { useState } from 'react'
import { Link } from 'react-router-dom';

const Login = () => {
    const [showPassword,setShowpassword]=useState(false)
  return (
    <div className="bg-gray-100 min-h-screen justify-center items-center flex">

        <div className="shadow-md rounded-xl bg-white w-full max-w-md">

            <div className="justify-center items-center flex flex-col p-6">
            <h2 className="text-2xl font-bold text-gray-800">Signin</h2>
            <p className="text-sm mb-6 text-gray-600">Welcome back! Please login to your account</p>
            </div>

            <form action="" className="p-2 ">
                <div className="relative">
                <i className="absolute bi bi-envelope left-3 top-1/2 text-gray-700 -translate-y-1/2"></i>
                <input type="text" placeholder="Enter your email" className="border px-6 py-2 rounded-md p-3 pl-10 focus:ring-1 outline-none border-gray-400 w-full focus:ring-green-600"/>
                </div>

                <div className="relative mt-4">
                    <i className="bi bi-lock absolute top-1/2 text-gray-500 -translate-y-1/2 left-3"></i>
                    <input  type={showPassword?"text":"password"} placeholder="Enter your password" className="border border-gray-400 outline-none w-full px-6 py-2 focus:ring-1 pl-10 focus:ring-green-600 rounded-md"/>
                    <i onClick={()=>setShowpassword(!showPassword)} className={`bi ${showPassword?"bi-eye-slash":"bi-eye"} right-3 absolute text-gray-700 top-1/2 -translate-y-1/2`}></i>
                </div>

                <button type="submit" className="bg-green-500 rounded-md text-white px-8 py-2  mt-4  w-100 ml-4 ">Login</button>
            </form>

            <p className="text-center mt-4 p-6 text-black">I don't have an account? <Link className="text-blue-500">Signup</Link></p>

        </div>

    </div>
  )
}

export default Login