import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/Navbar'
import {BrowserRouter, Routes, Route} from 'react-router'
import Home from './Pages/Home'
import Footer from './Components/Footer'
import Signup from './Pages/Signup'
import Login from './Pages/Login'
import Profile from './Pages/Profile'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   
     <BrowserRouter>
     <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/profile/:slug' element={<Profile/>}/>
      </Routes>
      <Footer/>
     </BrowserRouter>
     
    </>
  )
}

export default App
