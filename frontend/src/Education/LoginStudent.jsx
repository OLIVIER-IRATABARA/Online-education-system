import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginStudent() {
  const [email, setemail] = useState('');
  const [password, setpassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill in all fields");
      return;
    }
    fetch('http://localhost:5000/login/student', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: "include",
      body: JSON.stringify({ email, password })
    })
    .then((res) => {
      if (!res.ok) throw new Error("invalid credentials");
      return res.json();
    })
    .then((data) => {
      if (data) {
        localStorage.setItem("user", JSON.stringify(data)); // Store user data for later use
        navigate("/studenthome");
      } else {
        alert("Invalid credentials, please try again.");
      }
    })
    .catch((err) => console.error("Error:", err));
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white shadow-2xl rounded-2xl">
        <h2 className="text-3xl font-bold text-center text-gray-800">Student Login</h2>
        <p className="text-sm text-center text-gray-500">Enter your details to access your portal</p>
        
        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" 
              placeholder="name@university.edu"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              onChange={(e) => setemail(e.target.value)} 
            />
          </div>
          
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              onChange={(e) => setpassword(e.target.value)} 
            />
          </div>
        </div>

        <button 
          onClick={handleLogin}
          className="w-full py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 active:transform active:scale-95 transition-all duration-200 shadow-md"
        >
          Sign In
        </button>

      </div>
    </div>
  );
}
