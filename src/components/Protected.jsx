import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'

export default function Protected(props) {

    let {Component} = props
    let navigate = useNavigate();
    const [Login,setLogin] = useState(localStorage.getItem("Login")?true:false)

    useEffect(()=>{
        if(!Login){
          navigate('/login');
        }
    },[])

  return (
    <div>
      <Component/>
    </div>
  )
}
