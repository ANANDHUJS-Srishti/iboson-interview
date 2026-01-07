import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import ViewAllProducts from './Pages/ViewAllProducts/ViewAllProducts'
import Sidebar from './Components/Sidebar/Sidebar'

function App() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
        <Route path='/nav' element={<Navbar/>}></Route>
        <Route path='/view-all-prod' element={<><Navbar/><ViewAllProducts/></>}></Route>
      </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
