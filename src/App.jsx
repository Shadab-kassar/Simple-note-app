import './App.css'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Signup from './components/Signup'
import { BrowserRouter, Routes, Route } from 'react-router'
import Home from './components/Home'
import Data from './components/Data';
import { useState } from 'react'
import Protected from './components/Protected'


function App() {

  const [email, setEmail] = useState("");

  const fun=(emails)=>{
    setEmail(emails)
  }

  return (
    <BrowserRouter>
      <Navbar email={email} />
      <Routes>
        <Route path={`/`} element={ <Protected Component={Data}/> } />
        <Route path='/login/' element={<Login />}  />
        <Route path='/signup' element={ <Signup/> }/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
