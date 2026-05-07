import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function HomeStudents() {
  const [submissions, setSubmissions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // 1. Get logged-in student ID from localStorage
    const user = JSON.parse(localStorage.getItem("user"));
    const studentId = user?._id;

    if (studentId) {
      // 2. Fetch submissions for this specific student
      axios.get(`http://localhost:5000/getstudent-scores/${studentId}`)
        .then((res) => {
          // res.data.data contains the populated submission objects
          setSubmissions(res.data.data);
        })
        .catch((err) => console.error("Error fetching scores:", err));
    } else {
      console.warn("No student ID found. Please log in.");
    }
  }, []);

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-emerald-900 text-white p-6 hidden md:block">
        <h2 className="text-2xl font-bold mb-8">StudentHub</h2>
        <nav className="space-y-4">
          <button onClick={() => navigate('/home')} className="block w-full text-left py-2.5 px-4 rounded bg-emerald-800">Dashboard</button>
          <button className="block w-full text-left py-2.5 px-4 rounded hover:bg-emerald-800 transition">My Courses</button>
          <button onClick={() => navigate('/doassignment')} className="block w-full text-left py-2.5 px-4 rounded hover:bg-emerald-800 transition">Assignments</button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Welcome back, Student!</h1>
          <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">S</div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-medium">Completed Assignments</p>
            <p className="text-3xl font-bold text-emerald-600">{submissions.length}</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-medium">Last Score</p>
            <p className="text-3xl font-bold text-blue-600">
              {submissions.length > 0 ? submissions[submissions.length - 1].score : "N/A"}
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <p className="text-sm text-gray-500 font-medium">Status</p>
            <p className="text-3xl font-bold text-purple-600">Active</p>
          </div>
        </div>

        {/* Assignments/Scores List */}
        <h3 className="text-lg font-semibold mb-4 text-gray-700">My Assignment Scores</h3>
        <div className="grid gap-4">
          {submissions.length > 0 ? (
            submissions.map((sub) => (
              <div key={sub._id} className="bg-white p-5 rounded-xl shadow-sm flex items-center justify-between border border-gray-100 hover:border-emerald-300 transition">
                <div className="flex-1">
                  {/* Using optional chaining to safely access populated title */}
                  <h4 className="font-bold text-gray-800 text-lg">{sub.assignmentId?.title || "Deleted Assignment"}</h4>
                  <p className="text-xs text-gray-400 mt-1">Submitted on: {new Date(sub.submittedAt).toLocaleDateString()}</p>
                </div>
                
                <div className="flex items-center gap-6">
                  {/* Progress Bar Visual */}
                  <div className="hidden sm:flex flex-col items-end">
                    <div className="w-32 bg-gray-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-emerald-500 h-full transition-all duration-500" 
                        style={{ width: `${Math.min(sub.score, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  {/* Numerical Score */}
                  <div className="text-right">
                    <span className="text-xl font-bold text-emerald-700">{sub.score}</span>
                    <span className="text-gray-400 text-sm font-medium"> pts</span>
                  </div>
                  
                  <button className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition">
                    Details
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 bg-white rounded-xl border border-dashed border-gray-300">
              <p className="text-gray-500">No assignments submitted yet.</p>
              <button 
                onClick={() => navigate('/doassignment')}
                className="mt-4 text-emerald-600 font-bold hover:underline"
              >
                Go to Assignments
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
