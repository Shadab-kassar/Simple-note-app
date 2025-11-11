import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'

export default function Navbar(props) {

  const [Login, setLogin] = useState(false);

  let navigate = useNavigate();

  const handleLogout=()=>{
    localStorage.removeItem("Login")
    navigate('/login')
  }

  useEffect(()=>{
    localStorage.getItem("Login")?setLogin(true):setLogin(false)
  })

  return (
    <div className='fixed top-0 z-20 w-[100%] bg-gradient-to-r from-red-500 to-purple-500'>
      <div className=' w-[95%] md:w-[90%] lg:w-[80%] mx-auto font-bold flex flex-col justify-between sm:flex-row'>
        <div className='flex '>
            <div className='border-e-3 my-2 px-4'>
                <h1 className='text-[28px] font-custom'>Navbar</h1>
            </div>

            <div className=' mx-5 my-1 hidden sm:flex '>
                <ul className='flex gap-3 flex items-end [&>*]:hover:text-blue-500 [&>*]:hover:underline'>
                    <li><Link to={`/${props.email}`} >Home</Link></li>
                    <li>About</li>
                    <li>Home</li>
                    <li>Contact</li>
                </ul>
            </div>
        </div>
        {
          Login? 
        <div className='flex justify-between my-1 mx-5 gap-4 text-white font-bold'>
            <button onClick={handleLogout} className="px-5 shadow-lg bg-green-500 hover:bg-green-600 py-2 my-1 rounded-md" >Logout</button>
        </div>
        :
        <div className='flex justify-between my-1 mx-5 gap-4 text-white font-bold'>
            <Link to="/login"><button className="px-5 shadow-lg bg-green-500 hover:bg-green-600 py-2 my-1 rounded-md" >Login</button></Link>
            <Link to="/signup"><button className="px-5 shadow-lg bg-blue-500 hover:bg-blue-700 py-2 my-1 rounded-md" >Signup</button></Link>
        </div>
        }
      </div>
    </div>
  )
}
