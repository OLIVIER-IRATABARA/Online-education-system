import React, { useState, useEffect } from 'react'; // Added useEffect
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function DoAssignment() {
    const [assignments, setAssignments] = useState([]); // Use plural for arrays
    const[stanswer,setstanswer] = useState({})
    const navigate = useNavigate()

   useEffect(() => {
    axios.get('http://localhost:5000/do/assignment')
        .then(res => {
            // res.data is the WHOLE object {message: "...", data: [...]}
            // res.data.data is the ACTUAL ARRAY you want to map
            if (res.data && Array.isArray(res.data.data)) {
                setAssignments(res.data.data); 
            } else {
                console.warn("No data array found in response:", res.data);
                setAssignments([]);
            }
        })
        .catch(err => {
            if (err.response && err.response.status === 404) {
                console.log("No assignments exist in the database yet.");
            }
            console.error("Fetch error:", err);
        });
}, []);
const handleInputChange = (assignId,qIndex, value) => {
    setstanswer(prev => ({
        ...prev,
         [`${assignId}_${qIndex}`]: value 
    }));
};

// 1. Pass the assignment ID to the function
const SubmitAnswers = (id) => {
    // 1. Get student ID from wherever you stored it during login
    const studentData = JSON.parse(localStorage.getItem("user")); 
    const studentId = studentData?._id;

    if (!studentId) {
        alert("Please log in first!");
        return;
    }

    const currentAssignment = assignments.find(a => a._id === id);
    const orderedAnswers = currentAssignment.Questions.map((_, qIndex) => {
        return stanswer[`${id}_${qIndex}`] || "";
    });

    axios.post('http://localhost:5000/submit/assignment', {
        assignmentId: id,      // Matches backend key
        studentId: studentId,  // Matches backend key
        stanswer: orderedAnswers
    })
    .then(res => alert(`Submitted! Your Score: ${res.data.score}`))
    .catch(err => console.error(err));
}
    return (
        <div className="p-8 bg-gray-50 min-h-screen">
            
            <h1 className="text-2xl font-bold mb-6">Available Assignments</h1>
            <div className="grid gap-6">
                {assignments.map((assign) => (
                    <div key={assign._id} className="p-6 bg-white shadow rounded-xl border border-gray-200">
                        <h2 className="text-xl font-bold text-blue-700 mb-4">{assign.title}</h2>
                        
                        <div className="space-y-4">
                            {assign.Questions.map((q, qIndex) => (
                                <div key={qIndex} className="p-4 bg-gray-50 rounded-lg">
                                    <p className="font-semibold mb-2">{qIndex + 1}. {q.questionText}</p>
                                    <div className="grid grid-cols-2 gap-2 text-sm">
                                        <p className="p-2 bg-white border rounded w-40" 
                                        onClick={()=>{alert("answer saved")}}
                                        >A: {q.opt1}</p>
                                        <p className="p-2 bg-white border rounded w-40"
                                        onClick={()=>{alert("answer saved")}}
                                        >B: {q.opt2}</p>
                                        <p className="p-2 bg-white border rounded w-40"
                                        onClick={()=>{alert(`answer saved `)}}
                                        >C: {q.opt3}</p>
                                        <p className="p-2 bg-white border rounded w-40"
                                        onClick={()=>{alert(`answer saved ${q.opt4}`)}}
                                        >D: {q.opt4}</p>
                                        <input 
                                        placeholder='enter your answer'
                                        className='border rounded border-blue-500 ring ring-gray-300 focus:ring-blue-500 focus:outline-none p-2 w-60'
                                        type="text" name="" value={stanswer[`${assign._id}_${qIndex}`] || ""} 
                                        onChange={(e)=>handleInputChange(assign._id, qIndex, e.target.value)}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    
                       <button 
                       className="mt-6 w-full bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700"
                        onClick={() => SubmitAnswers(assign._id)} // Pass the ID here
                          >
                             Submit Assignment
                               </button>

                    </div>
                ))}
            </div>
            <button
            className='bg-blue-500 text-green-400 rounded px-100 py-2 hover:bg-blue-600'
            onClick={()=>navigate('/result')}
            >see results</button>
        </div>
    );
}
