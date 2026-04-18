import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'

import NabBar from './components/NabBar'
import { Route, Routes } from "react-router-dom"
import Signup from './components/Signup'
import StateBasics from './components/StateBasics'
import Name from './components/Name'
import Api from './components/Api'



function App() {
  const [count, setCount ] = useState(0)

return (
  <>
  <NabBar/>
  <Routes>
    <Route path='/login' element={<Login/>}/>
    <Route path='/s' element={<Signup/>}/>
    <Route path='/state' element={<StateBasics/>}/>
    <Route path='/name' element={<Name/>}/>
    <Route path='/api' element={<Api/>}/>
  </Routes>
  </>
  )

}

export default App

