import React, { useState } from 'react'
import SideBar from './SideBar';
import { NavLink, Outlet } from 'react-router-dom';

const StudentLayout = () => {
  const [isOpen,setIsOpen]=useState(false)
  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <SideBar isOpen={isOpen} setIsOPen={setIsOpen}/>

      <div>
        
        <main>
          <Outlet/>
        </main>
      </div>

    </div>
  )
}

export default StudentLayout