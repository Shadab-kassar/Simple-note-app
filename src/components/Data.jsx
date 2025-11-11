import React, { useEffect, useState } from 'react'
import AddNote from './AddNote';
import { preconnect } from 'react-dom';
import { useParams } from 'react-router';

export default function Data() {

  const [count,setCount]= useState(0);
  let par = localStorage.getItem("Login")
  // console.log(par)

  const [notpop, setNotpon] = useState("");
  const [deletepop, setDeletepop] = useState(false);
  const [deleteid, setdeleteid] = useState(null);

  const [parsed, setParsed] = useState(() => {
  const data = localStorage.getItem("data")?JSON.parse(localStorage.getItem("data")):[];

    return data || []
      
  });
  
  // console.log(parsed)
  
  const cancelpop=()=>{
    setNotpon("")
  }

  const deleteNote = (id) => {
    setParsed(prev => {
      let index = prev.findIndex(item=>item.email===par)
      if(index !== -1){
        let prevnote = prev[index].notes
        const next = prevnote.filter(item => item.id !== id);
        prev[index].notes = next
        console.log(prev)
        localStorage.setItem("data", JSON.stringify(prev));
        return prev;
      }
    })
  }

  const addNote=(id, title, tag, description)=>{

    let newobj = {email:par,notes:[{id:id, title:title, tag:tag, description:description}]}

    setParsed(prev => {
    let newState;
    if (prev.length === 0) {
      newState = [ newobj ];
    } else {
      const index = prev.findIndex(item => item.email === par);
      if (index !== -1) {
        // update that item
        newState = prev.map((item, i) => {
          if (i === index) {
            return {
              ...item,
              notes: [...(item.notes || []), { id, title, tag, description }]
            };
          }
          return item;
        });
      } else {
        newState = [...prev, newobj];
      }
    }
    // No localStorage inside here
    localStorage.setItem("data", JSON.stringify(newState));
    return newState;
  });
    cancelpop();
  }

  const updateNote=(tag, description)=>{
    setParsed(prev => {
      const index = prev.findIndex(item => item.email === par);
      if (index === -1) return prev;

      const prevnote = prev[index].notes || [];
      const target = prevnote.find(item => item.id == deleteid);
      if (!target) {
        console.warn("Note not found for deleteid:", deleteid);
        return prev;
      }

      // updated note data
      const updatedNote = {
        id: deleteid,
        title: target.title,
        tag: tag,
        description: description
      };

      // build new note array
      const updatedNotes = prevnote.map(item =>
        item.id == deleteid ? updatedNote : item
      );

      // update parsed array immutably
      const newParsed = [...prev];
      newParsed[index] = { ...prev[index], notes: updatedNotes };

      localStorage.setItem("data", JSON.stringify(newParsed));
      return newParsed;
    });

    setdeleteid(null)
    cancelpop();
  }

  return (
    <div className='relative min-h-screen pt-28 sm:pt-15 bg-[linear-gradient(135deg,#FFCF71_10%,#2376DD_100%)] font-bold' >
      {
        notpop=="add"? <AddNote addition={{addNote:addNote, cancelpop:cancelpop, addtext:"Add Note", class:"", pad:"py-3", click:"add" }} /> : 
        notpop=="update"? <AddNote addition={{updateNote:updateNote, cancelpop:cancelpop, addtext:"Update Note", class:"hidden", pad:"-py-3", click:"update" }} />:""
      }
      {
        deletepop?
        <div className='fixed w-[100%] z-5 top-[30%] '>
          <div className='rounded-md w-[60%] sm:w-[40%] lg:w-[30%] my-5 py-5 mx-auto text-center bg-[linear-gradient(135deg,#3C8CE7_10%,#00EAFF_100%)]'>
            <h1>Do you Want to Delete this Note ?</h1>
            <div className='flex justify-between my-3 w-[80%] lg:w-[50%] mx-auto '>
                <button onClick={()=>{setDeletepop(false)}} className='px-3 py-2 bg-green-500 rounded-md text-white font-bold'>Cancel</button>
                <button onClick={()=>{deleteNote(deleteid);setDeletepop(false)}} className=' px-3 py-2 bg-red-600 rounded-md text-white font-bold'>Delete</button>
            </div>
          </div>
        </div>:""
      }
      
     
      <div className='w-[95%] md:w-[90%] lg:w-[80%] border border-transparent mx-auto '>
        <div className='flex py-3 mx-2 items-center justify-between mt-5 bg-white rounded-md'>
          <div>
            <h1 className='text-[22px] md:text-[34px] font-custom font-bold mx-2' >Your Notes</h1>
          </div>
          <div className='flex gap-3 md:gap-7 items-center px-5 relative'>
            <button onClick={()=>{setNotpon("add");}} className=' group bg-black text-white w-8 h-8 rounded-md'>
              <i className="fi fi-br-plus text-xl "></i>
              <div className='z-1 text-[11px] hidden group-hover:flex absolute left-0 px-2 bg-white rounded-sm text-black'>
                <span>Add note</span>
              </div>
              </button>
   
              <div className='border rounded-sm w-8 px-1 h-8 flex justify-evenly flex-col'>
                <span className='bg-black h-[5px]'></span>
                <span className='bg-black h-[5px]'></span>
                <span className='bg-black  h-[5px]'></span>
              </div>

              <div className='border px-1 rounded-sm w-9 h-8 flex justify-evenly flex-col'>
                <div className='flex justify-around [&>*]:rounded-xs'>
                  <span className='bg-black w-3 h-[6px]'></span>
                  <span className='bg-black w-3 h-[6px]'></span>
                </div>
                <div className='flex justify-around [&>*]:rounded-xs'>
                  <span className='bg-black w-3 h-[6.3px]'></span>
                  <span className='bg-black w-3 h-[6.3px]'></span>
                </div>
              </div>
          </div>
        </div>

        {/* Card Divs */}
        <div>
          {
            !parsed?"":
            parsed.map((items,i)=>{
            if(items.email === par){
             return parsed[i].notes.map((item,i)=>{

            return <div key={i} className='p-3 rounded-lg mx-2 my-6 text-[18px] bg-white shadow-lg'>
              <div className='flex justify-between'> 
                <h1 className='text-green-700 font-bold text-[25px]'>{item.title}</h1>
                <div className=' flex gap-7 relative px-2 md:px-8'>
                  <button className=' group'>
                    <i onClick={()=>{setDeletepop(true);setdeleteid(item.id)}} className="fi fi-bs-trash text-2xl"></i>
                    <div className=' z-1 hidden text-[11px] group-hover:flex absolute left-0 px-2 bg-white rounded-sm'>
                      Delete Note
                    </div>
                  </button>
                  <button onClick={()=>{setdeleteid(item.id);setNotpon("update");}} className=' group'>
                    <i className="fi fi-bs-rotate-square text-2xl"></i>
                    <div className=' z-1 text-[11px] hidden group-hover:flex absolute left-14 px-2 bg-white rounded-sm '>
                      Update Note
                    </div>
                  </button>
                </div>
              </div>
              <h1 className='wrap-anywhere'>Tag : {item.tag}</h1>
              <h1 className='wrap-anywhere'>Description : {item.description}</h1>
            </div>
            })
            }else{
              return ""
            }

            }) 

          } 

        </div>

      </div>
    </div>
  )
}
