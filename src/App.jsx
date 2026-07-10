import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import DeleteHouseboat from './components/DeleteHouseboat'
import SearchHouseboat from './components/SearchHouseboat'
import AddHouseboat from './components/AddHouseboat'
import {BrowserRouter,Routes,Route}from 'react-router-dom'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
    <Routes>
      <Route path='/' element={<AddHouseboat/>} />
      <Route path='/search' element={<SearchHouseboat/>} />
      <Route path='/delete' element={<DeleteHouseboat/>} />
      
       
      

    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
