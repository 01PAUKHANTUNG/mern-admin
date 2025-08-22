import React from 'react'
import logo from '../assets/zfubrand.png'

const Navbar = ({setToken}) => {
  return (
       <div className='bg-white py-6 h-[170px] z-10 border-b-2 border-gray-700 sticky top-0 '>
              <div className='flex w-[95%] mx-auto justify-between items-center'>
                 <img src={logo} className='w-[140px] h-[140px]'  alt='' />
                 <button onClick={()=>setToken('')} className='px-4 py-2 bg-gray-700 text-white text-2xl hover:bg-gray-800 rounded-md'> Logout</button>
            </div>
        </div>
  )
}

export default Navbar
