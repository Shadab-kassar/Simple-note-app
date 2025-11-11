import React, { useState } from 'react'
import { useNavigate } from 'react-router';

export default function Login() {

    let navigate = useNavigate();
    const [match, setMatch] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

    const smcharacter=(str)=>{
      let fstr = str.charAt(0)
      fstr =  fstr.toLowerCase()
      fstr = fstr + str.slice(1,)
      setEmail(fstr)
    }

    const handleSubmit=async(e)=>{
        e.preventDefault();
        smcharacter(email)
        let prev = localStorage.getItem("users")?JSON.parse(localStorage.getItem("users")):[]

        let index = prev.findIndex((item)=>item.email===email)

        if(index != -1){
            if(prev[index].password===password){
                localStorage.setItem("Login",`${email}`);
                navigate(`/`)
            }
            else{
                setMatch("Password Incorrect.")
                setTimeout(()=>{
                    setMatch("")
                },2000)
            }
        }
        else{
            setMatch("Please login First.")
            setTimeout(()=>{
                setMatch("")
            },2000)
        }

    }

  return (
    <div className='h-screen border border-transparent bg-[linear-gradient(135deg,#F97794_10%,#623AA2_100%)]' >
      <div className='w-[90%] md:w-[80%] pt-10 text-center my-20 mx-auto'>
        <h1 className='font-bold underline decoration-black text-3xl md:text-5xl text-white' >Log in</h1>
        <div className='border w-[100%] lg:w-[50%] bg-white mx-auto rounded-xl m-10'>
            <form onSubmit={handleSubmit} className='pb-10 flex gap-6 flex-col' >
                <div className='h-7 pt-3'>
                <p className=' text-red-600 font-semibold' >{match}</p>
                </div>
                <input required name='email' onChange={(e)=>setEmail(e.target.value)} value={email} className='border px-2 mx-2 md:mx-10 h-10 rounded-sm' type='email' placeholder='Enter Your Email'/>
                <input required name='password' onChange={(e)=>setPassword(e.target.value)} value={password} className='border px-2 mx-2 md:mx-10 h-10 rounded-sm' type='password' placeholder='Enter Your Password'></input>
                <button  className='rounded-md border w-30 mx-auto px-5 py-2 bg-blue-600 font-semibold hover:bg-blue-800 text-white' >Log In</button>
            </form>
        </div>
        <h1 className='text-white text-3xl font-bold underline'>Thank You</h1>
      </div>
    </div>
  )
}
