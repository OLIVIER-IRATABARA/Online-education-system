import {React,useState, useEffect} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
export default function HomeTeacher() {
  const navigate = useNavigate();
  const[std,setStd] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/getstudents')
      .then((res)=>{    setStd(res.data.data);
      })
      .catch((err)=>console.log(err));
  }, []);
  return (
   
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar - Same style, different links */}
      <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block">
        <h2 className="text-2xl font-bold mb-8">Portal: Teacher</h2>
        <nav className="space-y-4">
          <li>
          <ul href="#" className="block py-2.5 px-4 rounded bg-slate-800">Overview</ul>
          <ul className="block py-2.5 px-4 rounded hover:bg-slate-800 transition" onClick={() => navigate("/assignmentcreate")}>
            Create Assessment
          </ul>
          <ul href="#" className="block py-2.5 px-4 rounded hover:bg-slate-800 transition">Grading</ul>
          <ul href="#" className="block py-2.5 px-4 rounded hover:bg-slate-800 transition">Analytics</ul>
          </li>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800">Teacher Dashboard</h1>
          <button className="bg-emerald-600 text-white px-6 py-2 rounded-lg shadow-lg hover:bg-emerald-700"
          onClick={()=> navigate("/assignmentcreate")}
          >+ New Assignment</button>
        </header>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-700 mb-4">Total Students Enrolled</h3>
            <p className="text-5xl font-extrabold text-slate-800">1,248</p>
            <p className="text-emerald-500 text-sm mt-2">↑ 12% increase this month</p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-700 mb-4">Course Rating</h3>
            <p className="text-5xl font-extrabold text-amber-500">4.9<span className="text-2xl text-gray-300">/5.0</span></p>
            <p className="text-gray-500 text-sm mt-2">Based on 450+ reviews</p>
          </div>
        </div>

        {/* Recent Activity Table */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 bg-gray-50">
            <h3 className="font-bold text-gray-800">Pending Assignments</h3>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="text-sm text-gray-400 border-b border-gray-100">
                <th className="p-4 font-medium">Student Name</th>
                <th className="p-4 font-medium">Trade</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {std.map((s)=>(
                <tr className="border-b border-gray-50 hover:bg-gray-50 transition" key={s._id}>
                  <td className="p-4 font-medium">{s.userName}</td>
                  <td className="p-4 text-gray-600">{s.trade}</td>
                  <td className="p-4"><span className="px-2 py-1 bg-amber-100 text-amber-700 text-xs rounded-full">Waiting</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
