import React, { useEffect } from 'react'
import ListGalhangte from './ListGalhangte'
import upload from '../assets/upload.png'
import { useState } from 'react'
import { toast } from 'react-toastify';
import axios from 'axios';
import { backendUrl } from '../App';

const Galhangte = ({token}) => {

    const [image, setImage] = useState()
    const [name, setName] = useState([])
    const [date, setDate] = useState()


    const submitHandle = async(e)=>{
        e.preventDefault()
        if(image === undefined){
     
         return toast.error("Add Image")
      }

    try {

       const formData = new FormData();
       formData.append("name",name)
       formData.append("date", date)
      image && formData.append("image1", image)
      
      const response = await axios.post(backendUrl + '/api/galhangte/addGalhangte', formData, {headers:{token}})
      console.log(response.data)
            if(response.data.success){
              
              toast.success("Galhang Image Added")
              setImage();
              setName('');
              setDate('');
            }
      
      
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
    }

  

  return ( 
    <div className='flex'>
       <div className='w-[50%] border-r-2 h-[80vh] border-gray-700 '>
          <form onSubmit={submitHandle} className='flex flex-col gap-3 px-4 py-4'>
                      
                       <label htmlFor='image'>
                       <input onChange={(e)=>setImage(e.target.files[0])} type='file' id='image' hidden />
                       <img  className='mx-auto w-[160px] border-2 py-2 px-2 border-gray-600 cursor-pointer' src={`${image ? URL.createObjectURL(image) : upload}`} alt='' />
                       </label>
          
                       <label htmlFor='name'  className='flex flex-col gap-2'>
                         Name
                         <input onChange={(e)=>setName(e.target.value)} value={name} className='py-2 px-2 border-2 border-gray-700' id='name' type='text' required />
                       </label>

                        <label htmlFor='date'  className='flex flex-col gap-2'>
                         Date
                         <input onChange={(e)=>setDate(e.target.value)} value={date} className='py-2 px-2 border-2 border-gray-700' id='name' type='date' required />
                       </label>

      
                       <button type='submit' className=' text-center bg-blue-600 text-white py-2 px-2 active:bg-blue-700' > Galhang </button>
             </form>
        </div>

       <div className='w-[50%]'>
              <ListGalhangte token={token}/>
        </div>      
    </div>
  )
}

export default Galhangte
