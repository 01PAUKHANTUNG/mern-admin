import React, { useState, useEffect } from 'react'
import upload from '../assets/upload.png'
import ListBlog from './ListBlog'
import axios from 'axios';
import { backendUrl } from '../App';
import { toast } from 'react-toastify';

const AddBlog = ({token}) => {

  const [image, setImage]  = useState();
  const [writer, setWriter] = useState();
  const [title, setTitle] = useState('');
  const [text, setText] = useState();

   
  const submitHandle = async(e)=>{   
    e.preventDefault()
    
   
    if(image === undefined){
 
      return toast.error("Add Image")
    }
    
    try {
      const formData = new FormData();
      formData.append("writer",writer)
      formData.append("title",title)
      formData.append("text",text)

      image && formData.append("image1", image)
  
     const response = await axios.post(backendUrl + '/api/blogs/addBlog', formData , {headers:{token}})


      if(response.data.success){
        console.log(response.data)
        toast.success("Blog Added")
        setImage();
        setText('');
        setTitle('');
        setWriter('');  
      }
 

    } catch (error) {
      console.log(error)
      
    }
  }


  return (
    <div>
        <div className='flex'>
          <div className='w-[50%] border-r-2 border-gray-700 '>
            <form onSubmit={submitHandle} className='flex flex-col gap-3 px-4 py-4'>
            
             <label htmlFor='image'>
             <input onChange={(e)=>setImage(e.target.files[0])} type='file' id='image' hidden />
             <img  className='mx-auto w-[160px] border-2 py-2 px-2 border-gray-600 cursor-pointer' src={`${image ? URL.createObjectURL(image) : upload}`} alt='' />
             </label>

             <label htmlFor='writer'  className='flex flex-col gap-2'>
               Writer
               <input onChange={(e)=>setWriter(e.target.value)} value={writer} className='py-2 px-2 border-2 border-gray-700' id='writer' type='text' required />
             </label>
            
                <label htmlFor='title' className='flex flex-col gap-2'> 
               Title
               <input onChange={(e)=>setTitle(e.target.value)} value={title} className='py-2 px-2 border-2 border-gray-700' id='title' type='text' required />
             </label>

             <textarea onChange={(e)=>setText(e.target.value)} className='h-[200px] py-2 px-2 border-2 border-gray-700' required />

             <button type='submit' className=' text-center bg-blue-600 text-white py-2 px-2' > Add Product</button>
             
             </form>
          </div>
          <div className='w-[50%]'>
              <ListBlog token={token}/>
          </div>
        </div>
    </div>
  )
}

export default AddBlog
