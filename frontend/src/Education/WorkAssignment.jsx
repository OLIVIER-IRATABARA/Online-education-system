import React, { useState } from 'react'

export default function WorkAssignment() {
    const[assignment,setassignment] = useState([])
    axios.get('http://localhost:5000/work/assignment')
    .then(res=>{setassignment(data)
        alter("work your assignment")
    })
    .catch(err =>{
        console.log(err)
    })
  return (
    <div
    onClick={()=> navigate('/doassignment')}
    >
      {assignment.map(assign=>{
        <div key={assign._id}>
            <p>{assign.title}</p>
          
        </div>
      })}
    </div>
  )
}
