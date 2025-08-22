import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { backendUrl } from '../../../../full stact  3/admin/src/App'
import { currency } from '../App'

const ListProduct = ({token}) => {
  const [data, setData] = useState([])
  const [itemId, setItemId] = useState()
  
  const listData = async()=>{
    const response = await axios.get(backendUrl + '/api/products/listProduct')
    if(response.data.success){
      setData(response.data.products)
    }
  }

const removeData = async(id)=>{
   
  try {
     const response = await axios.post(backendUrl + '/api/products/removeProduct', {id}, {headers:{token}})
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
       <div className=' grid grid-cols-[2fr_1fr_2fr_1fr_1fr_1fr] text-center'>
         <p className='text-xl font-semibold italic'>Product</p>
         <p className='text-xl font-semibold italic'>Category</p>
         <p className='text-xl font-semibold italic'>Description</p>
         <p className='text-xl font-semibold italic'>Sizes</p>
         <p className='text-xl font-semibold italic'>Price</p>
         <p className='text-xl font-semibold italic'>Remove</p>
       </div>

       <hr className='mt-2 border border-gray-500' />

       <div className='flex flex-col gap-4 py-10'>
         {
          data.map((item, index)=>(
            <div key={index} className='grid grid-cols-[2fr_1fr_2fr_1fr_1fr_1fr] items-center text-center'>
                 <img src={item.image} className='w-[100px] h-[100px]' />
                 <p>{item.category}</p>
                 <p>{item.description}</p>
                 <p>{item.sizes} </p>
                 <p>{currency}{item.price}.00</p>
                 <p onClick={()=>removeData(item._id)} className='text-xl font-semibold cursor-pointer hover:text-red-500'>X</p>
              </div>
          ))
         }
       </div>
    </div>
  )
}

export default ListProduct
