import React, { useState } from 'react'
import { useNavigate } from 'react-router';

export default function Signup() {

  let navigate = useNavigate();
    
    const [match, setMatch] = useState("");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [cPassword, setCPassword] = useState("");

    const smcharacter=(str)=>{
      let fstr = str.charAt(0)
      fstr =  fstr.toLowerCase()
      fstr = fstr + str.slice(1,)
      setEmail(fstr)
    }

   const handleSubmit=(e)=>{
     e.preventDefault();
     smcharacter(email)
    if(password===cPassword){
        let prev =  localStorage.getItem("users")?JSON.parse(localStorage.getItem("users")):""

        let newUser = {
            name:name,
            email:email,
            password:password,
        }

        let users = [...prev, newUser]

        localStorage.setItem("users",  JSON.stringify(users))

        setName("")
        setEmail("")
        setPassword("")
        setCPassword("")
        navigate('/login')
    }
    else{
        setMatch("Password Not matched.")
        setTimeout(() => {
         setMatch("")   
        }, 2000);
    }
   }


  return (
    <div className='flex py-5 h-screen bg-[linear-gradient(135deg,#FF7AF5_10%,#513162_100%)] py-20'>
      <div className='w-[95%] md:w-[80%] pt-10 sm:pt-0 items-center mx-auto'>
        <h1 className='text-3xl md:text-5xl text-center font-bold' >Signup</h1>
        <div className='rounded-lg border border-gray-500 bg-white md:w-[100%] lg:w-[50%] font-medium py-5 pb-5 my-10 mx-auto'>
            <div className='h-7'>
                <p className='text-center text-red-600' >{match}</p>
            </div>
            <form onSubmit={handleSubmit} className='pt-2 pb-10 gap-8 flex flex-col'>
                <input required name='name' value={name} onChange={(e)=>setName(e.target.value)} className='border border-gray-300 h-10 rounded-md px-2 mx-10' type='text' placeholder='Name:'></input>
                <input required name='email' value={email} onChange={(e)=>setEmail(e.target.value)} className='border border-gray-300 h-10 rounded-md px-2 mx-10' type='email' placeholder='Email:'></input>
                <input required name='password' autoComplete="current-password" value={password} onChange={(e)=>setPassword(e.target.value)} className='border border-gray-300 h-10 rounded-md px-2 mx-10' type='password' placeholder='Password:'></input>
                <input required name='cpassword' autoComplete="current-password" value={cPassword} onChange={(e)=>setCPassword(e.target.value)} className='border border-gray-300 h-10 rounded-md px-2 mx-10' type='password' placeholder='Password:'></input>
                <button className=' rounded-md mx-auto w-30 px-5 py-3 bg-green-500 hover:bg-green-600 text-white font-bold' >Submit</button> 
            </form>
        </div>
      </div>
    </div>
  )
}
