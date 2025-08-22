import React, { useEffect, useState } from 'react'
import ListEvent from './ListEvent';
import upload from '../assets/upload.png'
import { toast } from 'react-toastify';
import axios from 'axios';
import { backendUrl } from '../App';

const AddEvent = ({token}) => {

  const [image, setImage] = useState();


  const submitHandle = async (e)=>{
    e.preventDefault();

    if(image === undefined){
     
         return toast.error("Add Image")
      }

    try {

       const formData = new FormData();
      image && formData.append("image1", image)
      
      const response = await axios.post(backendUrl + '/api/events/addEvent', formData, {headers:{token}})
      
            if(response.data.success){
              
              toast.success("Event Image Added")
              setImage();         
            }
      
      
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
    
  }

  return (
    
       <div>
        <div className='flex'>
          <div className='w-[50%] h-[80vh] border-r-2 border-gray-700 '>
            <form onSubmit={submitHandle} className='flex flex-col gap-3 px-4 py-4'>
            
             <label htmlFor='image'>
             <input onChange={(e)=>setImage(e.target.files[0])} type='file' id='image' hidden />
             <img  className='mx-auto w-[160px] border-2 py-2 px-2 border-gray-600 cursor-pointer' src={`${!image ? upload : URL.createObjectURL(image)}`} alt='' />
             </label>

             <button type='submit' className=' text-center bg-blue-600 text-white py-2 px-2 active:bg-blue-700' > Add Up Coming Event</button>
             
             </form>
          </div>
          <div className='w-[50%]'>
              <ListEvent token={token}/>
          </div>
        </div>
    </div>
    
  )
}

export default AddEvent
