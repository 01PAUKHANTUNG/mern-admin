import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { backendUrl } from '../App'

const ListEvent = ({token}) => {
 const [event, setEvent]  = useState([])

 const listData = async ()=>{
  const response = await axios.get(backendUrl + '/api/events/listEvent')
  if(response.data.success){
    
     setEvent(response.data.events)
  }
 }

  const removeData = async(id)=>{
   
  try {
     const response = await axios.post(backendUrl + '/api/events/removeEvent', {id}, {headers:{token}})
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
         event.map((item, index)=>(
          <div key={index} className='grid grid-cols-[2fr_2fr]  items-center text-center'>
                <img src={item.image} className='w-[150px] h-[150px] mx-auto' /> 
                <p  onClick={()=>removeData(item._id)} className='text-xl font-semibold cursor-pointer hover:text-red-500'>X</p>
                
          </div>
         ))
         }
    </div>
  )
}

export default ListEvent
