//https://demo82.leotheme.com/prestashop/vt_olight_elementor/en/home-5.html

import React from 'react'
import Home from './Pages/Home'
import Aboute from './Pages/Aboute'
import Blog from './Pages/Blog'
import Contect from './Pages/Contect'
import Shop from './Pages/Shop'
import Product from './Pages/Product'
import EditProduct from './Pages/Admin/EditProduct'



 import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'
import AddProduct from './Pages/Admin/AddProduct'


const App = () => {
  return (
   <>
    <Router>
      <Routes>
       <Route path='/' element={<Home/>}/>
       <Route path='/about' element={<Aboute/>}/>
       <Route path='/Blog' element={<Blog/>}/>
       <Route path='/Contect' element={<Contect/>}/>
       <Route path='/Shop' element={<Shop/>}/>
       <Route path='/Product' element={<Product/>}/>
       <Route path='/admin/add-product' element={<AddProduct/>}/>
       <Route path="/admin/edit-product/:id" element={<EditProduct />}/>
       
       
      </Routes>
      </Router>
   </>
    
  )
}

export default App