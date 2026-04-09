import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='flex flex-row gap-3 flex-wrap  p-3  bg-gray-300 mb-5 justify-evenly items-center  w-screen mt-4'>
      <NavLink className='bg-gray-500 p-2 font-semibold text-lg  text-white rounded-md w-12 cursor-pointer active:scale-95'
       to="/0"
        
      >Mon
      </NavLink>
      <NavLink className='bg-gray-500 p-2 font-semibold text-lg text-white rounded-md w-12 cursor-pointer active:scale-95'
        to="/1"
      >Tue</NavLink>
      <NavLink className='bg-gray-500 p-2 font-semibold text-lg text-white rounded-md w-12 cursor-pointer active:scale-95'
        to="/2"
      >Wed</NavLink>
      <NavLink className='bg-gray-500 p-2 font-semibold text-lg text-white rounded-md w-12 cursor-pointer active:scale-95'
        to="/3"
      >Thu</NavLink>
      <NavLink className='bg-gray-500 p-2 font-semibold text-lg text-white rounded-md w-12 cursor-pointer active:scale-95'
        to="/4"
      >Fri</NavLink>
      
    </div>
  )
}

export default Nav