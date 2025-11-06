import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import Data from './components/Data'
import AddNote from './components/AddNote'

function App() {
  const [addpop, setAddPop] = useState(false);

  // let data=[
  //   {
  //     id:1,
  //     title:"id-1",
  //     tag:"abc",
  //     decrptiom:"Hello how are You"
  //   },
  //   {
  //     id:2,
  //     title:"id-2",
  //     tag:"abc",
  //     decrptiom:"Hello how are You"
  //   },
  //   {
  //     id:3,
  //     title:"id-3",
  //     tag:"abc",
  //     decrptiom:"Hello how are You"
  //   },
  //   {
  //     id:4,
  //     title:"id-4",
  //     tag:"abc",
  //     decrptiom:"Hello how are You"
  //   },
  //   {
  //     id:5,
  //     title:"id-5",
  //     tag:"abc",
  //     decrptiom:"Hello how are You"
  //   },
  // ]

  // localStorage.setItem("data",JSON.stringify(data))

  return (
    <>
      <Navbar/>
      <Data addpop={addpop} />
    </>
  )
}

export default App
