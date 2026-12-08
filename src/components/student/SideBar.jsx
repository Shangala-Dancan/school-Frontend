import React from 'react'
import { NavLink } from 'react-router-dom';

const SideBar = ({isOpen,setIsOPen}) => {
    const linkclass=({isActive})=>`flex py-3 px-4 w-50 item-center gap-3 rounded-lg trasistion ${isActive?"bg-green-600 text-white shadow-sm":"text-gray-200 hover:bg-white/10"}`
  return (
    <>
        <aside className={`flex md:static z-50 left-0 top-0 bg-black/50 w-64 trasform text-white transition-transform shadow-lg ${isOpen?"translate-x-0":"-translate-x-full md:translate-x-0"}`}>
        <div className="p-5">
            <h2 className="text-2xl font-bold mb-8 flex justify-center items-center">My school</h2>

            <nav className="space-y-2">
                <NavLink className={linkclass} end>Dashboard</NavLink>
                <NavLink className={linkclass} end>My course</NavLink>
            </nav>
        </div>
        </aside>
    </>
  )
}

export default SideBar