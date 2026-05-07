import axios from 'axios';
import React, { useState, useEffect } from 'react';

export default function ResultStudent() {
    const [results, setResults] = useState([]);
    const [answers, setAnswers] = useState([]);

    useEffect(() => {
        // Fetch Results
        axios.get('http://localhost:5000/getresults')
            .then(res => {
                // Adjust this if your backend wraps data in an object (e.g., res.data.data)
                setResults(Array.isArray(res.data) ? res.data : res.data.data || []);
            })
            .catch(err => console.error("Error fetching results:", err));
    
        // Fetch Marking/Answers
        axios.get('http://localhost:5000/marking')
            .then(res => {
                setAnswers(Array.isArray(res.data) ? res.data : res.data.data || []);
            })
            .catch(err => console.error("Error fetching answers:", err));
    }, []); // Empty dependency array means this runs ONCE on load

    return (
        <div className="p-4">
            <h2 className="font-bold">Student Submissions:</h2>
            {results.map((res, index) => (
                <div key={res._id || index}>
                      <h3 className='font-bold'>{res.title}</h3>
                      {/* <p>question : {res.Questions.opt}</p> */}
                <p> Student Answer: {res.stanswer}</p> 
                </div>
            ))}

            <h2 className="font-bold mt-4">Correct Answers:</h2>
           {answers.map((ans) => (
               <div key={ans._id} className='bg-blue-100 w-90 rounded shadow-xl'>
        <h3 className='font-bold'>{ans.title}</h3>
        {ans.Questions.map((q, i) => (
            <div key={q._id || i}>
            <p key={i}>Q{i+1} Correct Answer: {q.Answer}</p>
            </div>
        ))}
    </div>
))}

        </div>
    );
}
