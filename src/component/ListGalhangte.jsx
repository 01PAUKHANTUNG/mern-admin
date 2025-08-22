import axios from 'axios'
import React from 'react'
import { backendUrl } from '../App'
import { useEffect } from 'react'
import { useState } from 'react'

const ListGalhangte = ({token}) => {
   const [hero, setHero]  = useState([])

 const listData = async ()=>{
  const response = await axios.get(backendUrl + '/api/galhangte/listGalhangte')
  if(response.data.success){
     setHero(response.data.galhangtes)
  }
 }

  const removeData = async(id)=>{
   
  try {
     const response = await axios.post(backendUrl + '/api/galhangte/removeGalhangte', {id}, {headers:{token}})
     listData()
  } catch (error) {
    console.log(error)
  }
    
}

 useEffect(()=>{
  listData()
 },[listData])

  return (
        <div className='flex flex-col gap-y-8 py-10'>
         {
         hero.map((item, index)=>(
          <div key={index} className='grid grid-cols-[2fr_2fr_2fr_2fr]  items-center text-center'>
                <img src={item.image} className='w-[150px] h-[150px] mx-auto' /> 
                <p>{item.name}</p>
                <p>{item.date}</p>
                <p  onClick={()=>removeData(item._id)} className='text-xl font-semibold cursor-pointer hover:text-red-500'>X</p>
                
          </div>
         ))
         }
    </div>
  )
}

export default ListGalhangte
