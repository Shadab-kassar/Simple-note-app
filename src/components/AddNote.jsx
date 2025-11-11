import React, { useState } from 'react'

export default function AddNote(props) {

  const [cancel, setcancel] = useState(false);
  const [title, settitle] = useState("");
  const [tag, settag] = useState("");
  const [description, setdescription] = useState("");

  const [checkempty, setCheckempty] = useState(false);

  function randomId(length = 8, alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789') {
  let id = '';
  const alphaLen = alphabet.length;
  for (let i = 0; i < length; i++) {
    id += alphabet.charAt(Math.floor(Math.random() * alphaLen));
  }
  return id;
}

  function funRandomId(prefix = 'ID', len = 6) {
  const randPart = randomId(len);
  const timePart = Date.now().toString(36);
  return `${prefix}-${timePart}-${randPart}`;
  }

  const handlenote=(btn)=>{ 
    if(btn=="add")
    {
      if(title.length<3 || tag.length<3 || description.length<3 ){
        setCheckempty(true)
        setTimeout(() => {
         setCheckempty(false) 
        }, 2000);
      }
      else{
        let id = funRandomId()
        props.addition.addNote(id,title,tag,description);
      }
    }

    else if(btn=="update"){
      if(tag.length<3 || description.length<3 ){
        setCheckempty(true)
        setTimeout(() => {
         setCheckempty(false) 
        }, 2000);
      }
      else{
      props.addition.updateNote(tag,description);
      }
    }
  }



  return (
    // "bg-white/10 backdrop-blur-sm"
    <div className='fixed w-[100%] h-[91vh] my-10 z-5 top-10 '>
      
      <div className='w-[95%] md:w-[80%] lg:w-[60%] mx-auto border rounded-lg my-5 bg-[linear-gradient(135deg,#F97794_10%,#623AA2_100%)]'>
        <div className='border md:p-3 px-0  rounded-lg text-center'>
          <div className='flex items-center justify-between px-2'>
            <h1 className='text-[35px] font-custom font-bold'>{props.addition.addtext}</h1>
            <button onClick={()=>{setcancel(!cancel);props.addition.cancelpop()}} ><i className="fi fi-br-cross text-xl"></i></button>
          </div>
          
          <div className='h-5 mb-2'>
              <div className={`bg-yellow mb-2 relative w-[50%] mx-auto ${checkempty?"relative":"hidden"} `}>
                <div className='absolute z-12 rounded-md'>
                </div>
                <h1 className='text-red-500 font-bold'>Please Enter All fields</h1>
              </div>
          </div>
            
          <div className='border-3 rounded-lg md:p-3 px-1 flex w-[100%] '>

            <div className='text-start flex flex-col w-[9rem] py-2 text-white font-bold'>
              <label className={` my-3 text-[20px] ${props.addition.class}`} >Title   :</label>
              <label className=' my-3 text-[20px]' >Tag   :</label>
              <label className='my-3 text-[20px]'>Description   : </label>
            </div>
            
            <div className={`md:px-1 flex flex-col w-[90%] ${props.addition.pad}`}>
              <input onChange={(e)=>settitle(e.target.value)} className={`px-2 border h-9 w-[100%] bg-white rounded-md ${props.addition.class}`} type='text'required ></input>  <br></br>
              <input onChange={(e)=>settag(e.target.value)}  className='px-2 border h-9 w-[100%] bg-white rounded-md' type='text' ></input>  <br></br>
              <textarea onChange={(e)=>setdescription(e.target.value)}  className='px-2 py-1 border h-20 w-[100%] bg-white rounded-md' type='text' ></textarea>
            </div>
          </div>

          <button type='submit' onClick={()=>{handlenote(`${props.addition.click}`)}} className='my-2 text-center px-4 py-3 rounded-md font-bold bg-blue-400'>{props.addition.addtext}</button>

        </div>

      </div>
    </div>
  )
}
