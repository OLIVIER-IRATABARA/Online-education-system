import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default function LoginTeacher() {
    const[email,setemail] = useState('')
    const[password,setpassword] = useState('')
    const navigate = useNavigate();
   const handleLogin = () => {
    axios.post('http://localhost:5000/login/teacher', {
        email: email,
        password: password
    },
    { withCredentials: true }) 
    .then((res) => {
        if (res.data) {
            alert("Login successful!");
            navigate("/teacherhome");
        } else {
            alert("Invalid credentials, please try again.");
        }
    })
    .catch((error) => {
        if (error.response && error.response.status === 401) {
            alert("Wrong email or password.");
        } else {
            console.error("Server error:", error);
        }
    });
}

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white shadow-2xl rounded-2xl">
        <h2 className="text-3xl font-bold text-center text-gray-800">Teacher Login</h2>
        <p className="text-sm text-center text-gray-500">Enter your details to access your portal</p>
        
        <div className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Email Address</label>
            <input 
              type="email" 
              name="email" 
              value={email} 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
              onChange={(e)=>{setemail(e.target.value)}}
            />
          </div>
          
          <div>
            <label className="block mb-1 text-sm font-medium text-gray-700">Password</label>
            <input 
              type="password" 
              value={password} 
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
      onChange={(e)=>{setpassword(e.target.value)}} /> <br /> </div>
      <button onClick={handleLogin} className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">Login</button><br />
      <button onClick={() => navigate("/teachersignup")} className="w-full py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors">or create account</button>
      </div>
    </div>
</div>
  )
}
