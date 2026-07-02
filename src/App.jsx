//https://demo82.leotheme.com/prestashop/vt_olight_elementor/en/home-5.html

import React from 'react'
import Home from './Pages/Home'
import Aboute from './Pages/Aboute'
import Blog from './Pages/Blog'
import Contect from './Pages/Contect'
import Shop from './Pages/Shop'

 import {BrowserRouter as Router,Routes,Route} from 'react-router-dom'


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
       
       
      </Routes>
      </Router>
   </>
    
  )
}

export default App