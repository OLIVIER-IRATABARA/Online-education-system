import React from 'react'
import { useState } from 'react';
import axios from 'axios';
export default function CelineFrontend() {
  const [name, setname] = useState('');
const handleSubmit = (e) => {
    e.preventDefault();
    // alert(`Submitted name: ${name}`);    
    axios.post('http://localhost:5000/register', { name })
    .then(res => alert("Submitted!"))
    .catch(err => alert("Error submitting"));
}
  return (
    <div>
      <form action="" className='flex flex-col justify-center items-center mt-20 gap-4' onSubmit={handleSubmit}>
        name:<input type="text" name="" id=""
        value={name}
        onChange={(e)=>setname(e.target.value)}
         className='border border-black-300 ring ring-blue-900 ' /> <br />
        <button type='submit'>Submit</button>
      </form>
        
    </div>
  )
}
