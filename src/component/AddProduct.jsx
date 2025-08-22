import React, { useState } from 'react'
import ListProduct from './ListProduct'
import upload from '../assets/upload.png'
import axios from 'axios'
import { backendUrl } from '../../../../full stact  3/admin/src/App'
import { toast } from 'react-toastify'


const AddProduct = ({token}) => {
  const [image1 , setImage1] = useState()
  const [sizes, setSizes] = useState([]);
  const [category, setCategory] = useState("T-Shirt");
  const [price, setPrice] = useState()
  const [description, setDescription] = useState();

  
  const submitHandle = async(e)=>{ 
    e.preventDefault()
    if(image1 === undefined){
      return toast.error("Add Image")
    }
    
    try {
      const formData = new FormData();
      formData.append("category",category)
      formData.append("price",price)
      formData.append("description", description)
      formData.append("sizes",JSON.stringify(sizes))

      image1 && formData.append("image1", image1)


     const response = await axios.post(backendUrl + '/api/products/addProduct', formData , {headers:{token}})

      if(response.data.success){
        toast.success("Product Added")
        setSizes([])
        setCategory('')
        setImage1('')
        setPrice('')
        setDescription('')
      }
 

    } catch (error) {
      console.log(error)
      
    }
  }

  return (
    <div className='flex'>

       <div className='w-[50%] border-r-2 border-gray-700 '>
         <div >
          <form onSubmit={submitHandle} className='flex flex-col gap-4 px-4 py-4'>


            <label htmlFor='image1'>
               <input onChange={(e)=>setImage1(e.target.files[0])} type='file' id='image1' className='hidden' />
               
               <img  src={image1 ? URL.createObjectURL(image1) : upload } className='mx-auto w-[160px] border-2 py-2 px-2 border-gray-600 cursor-pointer' alt='' />
            </label>
           
            
            <div className='flex flex-col gap-2'> <p> Product Category Name </p>
            <select onChange={(e)=>setCategory(e.target.value)} value={category} className='border-2 border-gray-600 py-2 px-2 ' >
               <option value='' className='text-gray-500 italic' disabled> Select Category</option>
               <option value='T-Shirt'>T-Shirt</option>
               <option value='Cap'>Cap</option>
               <option value='Watch'>Watch</option>
               <option value='KeyChain'>KeyChain</option>
               <option value='Flag'>Flag</option>
            </select>
            </div>

            <div className='flex flex-col gap-2'><p> Description</p>
            <textarea onChange={(e)=>setDescription(e.target.value)} value={description} type='text' id='description ' className='border-2 border-gray-700 py-2 px-2' required/>
            </div>

             <div className='flex gap-2 mx-auto'>
               <p onClick={()=>setSizes(prev=>prev.includes('S') ? prev.filter(item=> item !== 'S') : [...prev, 'S'])} className={` ${sizes.includes('S') ? 'bg-red-700' : 'bg-green-600'} py-4 px-4 w-[50px] text-center text-white hover:bg-green-900 cursor-pointer`}>S</p>
               <p onClick={()=>setSizes(prev=>prev.includes('M') ? prev.filter(item=> item !== 'M') : [...prev, 'M'])} className={` ${sizes.includes('M') ? 'bg-red-700' : 'bg-green-600'} py-4 px-4  w-[50px] text-center text-white hover:bg-green-900 cursor-pointer`}>M</p>
               <p onClick={()=>setSizes(prev=>prev.includes('XL') ? prev.filter(item=> item !== 'XL') : [...prev, 'XL'])} className={` ${sizes.includes('XL') ? 'bg-red-700' : 'bg-green-600'} py-4 px-4  w-[50px] text-center text-white hover:bg-green-900 cursor-pointer`}>XL</p>
               <p onClick={()=>setSizes(prev=>prev.includes('XXL') ? prev.filter(item=> item !== 'XXL') : [...prev, 'XXL'])} className={` ${sizes.includes('XXL') ? 'bg-red-700' : 'bg-green-600'} py-4 px-4  w-[50px] text-center text-white hover:bg-green-900 cursor-pointer`}>XXL</p>
             </div>

             <label htmlFor='price' className='flex flex-col gap-2'>
              Price
              <input onChange={(e)=>setPrice(e.target.value)} value={price} className='py-2 px-2 border-2 border-gray-700' min={0} type='number' id='price' placeholder='Price' required/>
             </label>

             <button type='submit' className=' text-center bg-blue-600 text-white py-2 px-2' > Add Product</button>
            </form> 
         </div>        
      </div>
 
       <div className='w-[50%]'>
         <ListProduct token={token}/>
       </div>
    </div>
  )
}

export default AddProduct
