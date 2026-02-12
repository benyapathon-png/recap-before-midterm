import React from 'react'
import { NavLink } from 'react-router'

function NavBar() {
  return (
    <div className='bg-pink-300 h-12 px-8 flex justify-center items-center shadow-md'>
        <div className='flex gap-7 font-semibold'>
        <NavLink to ="/" className='hover:text-rose-600' >Home</NavLink>
        <NavLink to ="register" className='hover:text-rose-600'>Register</NavLink>
        <NavLink to ="post" className='hover:text-rose-600'>Post</NavLink>
        <NavLink to ="login" className='hover:text-rose-600'>Login</NavLink>
        <NavLink to ="profile" className='hover:text-rose-600'>Profile</NavLink>
        <NavLink to ="token-profile" className='hover:text-rose-600'>Token Profile</NavLink>
        </div>
    </div>
  )
}

export default NavBar