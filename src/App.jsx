import React, { useState } from 'react'
import Navbar from './component/Navbar'
import Slide from './component/Slide'
import { Route, Routes } from 'react-router'
import AddProduct from './component/AddProduct'
import AddEvent from './component/AddEvent'
import AddBlog from './component/AddBlog'
import AddOrder from './component/AddOrder'
import Login from './pages/Login'
import ListProduct from './component/ListProduct'
import { ToastContainer } from 'react-toastify'
import Galhangte from './component/Galhangte'



export const backendUrl = import.meta.env.VITE_BACKEND_URL
export const currency = "$"

const App = () => {
  const [token, setToken] = useState('');

  return (
    <div>
      <ToastContainer />
      { token === '' ? <Login setToken={setToken}/>  :
       <div>
            <Navbar setToken={setToken}/>
            <div>
            <div className='flex w-full h-auto'>
                <div className=' w-[25%] border-r-2  border-gray-700 '> 
                    <Slide />
                </div>
                <div className='w-[100%]'> 
                    <Routes>
                      <Route path='/add-product' element={<AddProduct token={token}/>} />
                      <Route path='/add-event' element={<AddEvent token={token}/>} />
                      <Route path='/add-blog' element={<AddBlog token={token}/>} />
                      <Route path='/add-order' element={<AddOrder />} />
                      <Route path='/galhangte' element={<Galhangte token={token}/>} />
                                      
                    </Routes>
                </div>
            </div>
            </div>
       </div>
        }
    </div>
  )
}

export default App
