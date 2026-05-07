import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
const InputField = ({ label, type, value, onChange, placeholder }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input 
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
      required
    />
  </div>
);

export default function SignUp({ role = "Student" }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [trade, setTrade] = useState('');

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevents page reload
        const datas = { userName: name, email, password, role, trade };
        
        fetch('http://localhost:5000/register/student', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(datas)
        })
        .then(res => res.json())
        .then(data => {
            console.log("Success:", data);
            navigate("/studenthome"); // Redirect to student home after successful registration
        })
        .catch(err => console.error("Error:", err));
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100">
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-800">Sign Up as {role}</h2>
                    <p className="text-gray-500 mt-2">Create your account to get started</p>
                </div>
                
                <form onSubmit={handleSubmit}>
                    <InputField label="Full Name" type="text" value={name} onChange={(e)=>setName(e.target.value)} placeholder="John Doe" />
                    <InputField label="Trade" type="text" value={trade} onChange={(e)=>setTrade(e.target.value)} placeholder="SWD" />
                    <InputField label="Email Address" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="name@company.com" />
                    <InputField label="Password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" />
                    
                    <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg shadow-lg hover:shadow-emerald-200 transition-all mt-4">
                        Create {role} Account
                    </button>
                    <button 
                    onClick={() => navigate("/loginstudent")}
                    className="w-full mt-2 text-emerald-600 hover:text-emerald-700 font-medium py-2 rounded-lg transition-colors">
                        Already have an account? Login
                    </button>
                </form>
            </div>
        </div>
    );
}
