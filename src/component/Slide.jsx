import React from 'react'
import add from '../assets/add.png'
import list from '../assets/list.png'
import { Link } from 'react-router'


const Slide = () => {
  return (
       <div className=' sticky top-[200px] h-[80vh] py-6'>
       <div className='flex flex-col gap-4 '>

       
          <Link to='/add-product' className=''>
              <div className='flex w-[300px] mx-auto gap-4 border-2 border-gray-700 items-center py-2 px-2 cursor-pointer'>
             <img src={add} className='w-[30px]' alt=' ' />
             <p> Add Product Items </p>
              </div>
          </Link>

           <Link to='/add-blog' >
              <div className='flex w-[300px] mx-auto gap-4 border-2 border-gray-700 items-center py-2 px-2 cursor-pointer'>
             <img src={add} className='w-[30px]' alt=' ' />
             <p> Add Blog </p>
              </div>
          </Link>

           <Link to='/add-event' >
              <div className='flex w-[300px] mx-auto gap-4 border-2 border-gray-700 items-center py-2 px-2 cursor-pointer'>
             <img src={add} className='w-[30px]' alt=' ' />
             <p> Add Event </p>
              </div>
          </Link>

           <Link to='/galhangte'>
            <div className='flex w-[300px] mx-auto gap-4 border-2 border-gray-700 items-center py-2 px-2 cursor-pointer'>
                 <img src={add} className='w-[30px]' alt=' ' />
                <p> Galhangte</p>
            </div>
         </Link>
         
          
          <Link to='/add-order'>
            <div className='flex w-[300px] mx-auto gap-4 border-2 border-gray-700 items-center py-2 px-2 cursor-pointer'>
                 <img src={list} className='w-[30px]' alt=' ' />
                <p> Order</p>
            </div>
         </Link>

       </div>
      
    </div>
    
  )
}

export default Slide
