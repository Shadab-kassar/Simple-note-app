import React from 'react'

export default function Navbar() {
  return (
    <div className=' bg-gradient-to-r from-red-500 to-purple-500' >
      <div className=' w-[95%] md:w-[90%] lg:w-[80%] mx-auto font-bold flex flex-col justify-between sm:flex-row'>
        <div className='flex '>
            <div className='border-e-3 my-2 px-4'>
                <h1 className='text-[28px] font-custom'>Navbar</h1>
            </div>

            <div className=' mx-5 my-1 hidden sm:flex '>
                <ul className='flex gap-3 flex items-end [&>*]:hover:text-blue-500 [&>*]:hover:underline'>
                    <li>Home</li>
                    <li>About</li>
                    <li>Home</li>
                    <li>Contact</li>
                </ul>
            </div>
        </div>

        <div className='flex justify-between my-1 mx-5 gap-4 text-white font-bold'>
            <button className="px-5 shadow-lg bg-green-500 hover:bg-green-600 py-2 my-1 rounded-md" >Login</button>
            <button className="px-5 shadow-lg bg-blue-500 hover:bg-blue-700 py-2 my-1 rounded-md" >Signup</button>
        </div>

      </div>
    </div>
  )
}
