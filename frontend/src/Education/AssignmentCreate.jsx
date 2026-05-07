import React, { useState } from 'react';
import axios from 'axios';

export default function AssignmentCreate() {
  const [title, setTitle] = useState('');
  // Corrected state to use strings for options and match your schema's "Questions" key
  const [questions, setQuestions] = useState([{ 
    questionText: '', 
    opt1: '', opt2: '', opt3: '', opt4: '', 
    Answer: '', points: 1 
  }]);

  const addQuestion = () => {
    setQuestions([...questions, { 
      questionText: '', 
      opt1: '', opt2: '', opt3: '', opt4: '', 
      Answer: '', points: 1 
    }]);
  };

  // Helper to update specific fields in the array
  const updateField = (index, field, value) => {
    const newQ = [...questions];
    newQ[index][field] = value;
    setQuestions(newQ);
  };

  const handleSave = async () => {
    try {
      // Sending 'Questions' (Capital Q) to match your Mongoose Schema exactly
      await axios.post('http://localhost:5000/create/assignment', 
        { title, Questions: questions }, 
        { withCredentials: true }
      );
      alert("Assignment Created Successfully!");
    } catch (err) {
      console.error("Save Error:", err);
      alert("Failed to save assignment.");
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-2">Create Assignment</h2>
      
      <div className="mb-8">
        <label className="block text-sm font-semibold text-gray-600 mb-1">Assignment Title</label>
        <input 
          placeholder="e.g., Midterm Biology Quiz" 
          className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-blue-500 outline-none"
          onChange={(e) => setTitle(e.target.value)} 
        />
      </div>

      {questions.map((q, index) => (
        <div key={index} className="mb-10 p-6 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg shadow-sm">
          <div className="flex justify-between items-center mb-4">
            <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-bold">
              Question {index + 1}
            </span>
          </div>

          <input 
            placeholder="Enter the question text..." 
            className="w-full p-3 mb-4 border rounded-lg"
            value={q.questionText}
            onChange={(e) => updateField(index, 'questionText', e.target.value)}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            {['opt1', 'opt2', 'opt3', 'opt4'].map((opt) => (
              <input 
                key={opt}
                placeholder={`Option ${opt.slice(-1)}`}
                className="p-2 border rounded bg-white"
                value={q[opt]}
                onChange={(e) => updateField(index, opt, e.target.value)}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-green-700 uppercase mb-1">Correct Answer</label>
              <input 
                placeholder="Exact match of correct option" 
                className="w-full p-2 border-2 border-green-200 rounded-lg bg-green-50"
                value={q.Answer}
                onChange={(e) => updateField(index, 'Answer', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Points</label>
              <input 
                type="number"
                className="w-full p-2 border rounded-lg bg-white"
                value={q.points}
                onChange={(e) => updateField(index, 'points', e.target.value)}
              />
            </div>
          </div>
        </div>
      ))}

      <div className="flex gap-4 border-t pt-6">
        <button onClick={addQuestion} className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-bold hover:bg-gray-200 transition">
          + Add Another Question
        </button>
        <button onClick={handleSave} className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 shadow-md transition">
          Save Assignment
        </button>
      </div>
    </div>
  );
}
