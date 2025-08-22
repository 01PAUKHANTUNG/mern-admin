import axios from 'axios'
import React from 'react'
import {useState, useEffect} from 'react'
import { backendUrl } from '../App'

const ListBlog = ({token}) => {
 const [listBlog, setListBlog]  = useState([])

 const listData = async ()=>{
  const response = await axios.get(backendUrl + '/api/blogs/listBlog')
  if(response.data.success){
     setListBlog(response.data.blogs)
  }
 }

  const removeData = async(id)=>{
   
  try {
     const response = await axios.post(backendUrl + '/api/blogs/removeBlog', {id}, {headers:{token}})
     listData()
  } catch (error) {
    console.log(error)
  }
    
}

 useEffect(()=>{
  listData()
 },[listData])

  return (
    <div className='py-2 px-2'>
      <div className='grid grid-cols-[2fr_1fr_1fr_1fr_1fr] items-center text-center '>
         <p className='text-xl font-semibold italic'> Image </p>
         <p className='text-xl font-semibold italic'>Title</p>
         <p className='text-xl font-semibold italic'> Writer</p>
         <p className='text-xl font-semibold italic'> Date</p>
         <p className='text-xl font-semibold italic'> Remove</p>
      </div>
       <hr className='mt-2 border border-gray-500' />
      <div className='flex flex-col gap-4 py-10'>
       {
         listBlog.map((item, index)=>(
          <div key={index} className='grid grid-cols-[2fr_1fr_2fr_1fr_1fr_1fr] items-center text-center'>
                <img src={item.image} className='w-[100px] h-[100px] mx-auto' />
                <p>{item.title}</p>
                <p> {item.writer}</p>
                <p>{new Date(item.date).toLocaleDateString()}</p>
                <p  onClick={()=>removeData(item._id)} className='text-xl font-semibold cursor-pointer hover:text-red-500'>X</p>
          </div>
         ))
         }
        </div>
    </div>
  )
}

export default ListBlog
