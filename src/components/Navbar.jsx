import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

const Navbar = () => {
        const [openMenu,setOPenMenu]=useState(false)

        const {user,Logout,token} =useContext(AuthContext);


        const navigate=useNavigate();

        const HandleLogout=()=>{
            Logout();
            setOPenMenu(false);
        }


  return (
    <nav className="flex relative items-center justify-between px-8 shadow-sm bg-white">
            <div className="flex text-center items-center gap-3">
                <span className="h-15 w-15 bg-green-600 justify-center flex items-center p-6 rounded-full m-2 text-white text-4xl font-bold">S</span>
                <div className="hidden md:block">
                <h2 className=" text-gray-800 text-2xl font-bold ">My school</h2>
                <p className="text-sm text-gray-600">Inspiring Curiosity Growing minds</p>
                </div>
            </div>

            <div className="hidden md:flex items-center gap-6  text-gray-700 font-medium">
                <Link to="/" >Home</Link>
                <Link to="/about" >About</Link>
                <Link to="/" >Contact us</Link>
                {user&&token?(
                    <>
                    <span className="text-green-600 font-semibold">Hello, {user.first_name}</span>
                    <button onClick={HandleLogout} className="bg-red-500 rounded-sm px-5 py-2  text-sm text-white ">Logout</button>

                    </>

                ):<Link to="/login">Login</Link>}
                
            </div>

            <button onClick={()=>setOPenMenu(!openMenu)} className="text-gray-800 text-3xl md:hidden"><i className={` bi ${openMenu? "bi-x-lg": "bi-list"}`}></i></button>

            {openMenu&&(
                <div className="absolute top-full left-0 w-full flex flex-col p-6 gap-4 shadow-md bg-white md:hidden z-50">
                <Link to="/" onClick={()=>setOPenMenu(false)}>Home</Link>
                <Link to="/about" onClick={()=>setOPenMenu(false)}>About</Link>
                <Link to="/" onClick={()=>setOPenMenu(false)}>Contact us</Link>
                <Link to="/login" onClick={()=>setOPenMenu(false)}>Login</Link>

                </div>
            )}
        </nav>
  )
}

export default Navbar