import { useNavigate } from 'react-router-dom';

export default function Public() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Choose your career</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        {/* Student Card */}
        <button 
          onClick={() => navigate('/studentsignup')}
          className="p-8 border-2 border-transparent bg-white rounded-xl shadow-sm hover:shadow-md hover:border-emerald-500 transition-all text-center group"
        >
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">🎓</div>
          <h2 className="text-xl font-semibold text-gray-700">I am a Student</h2>
          <p className="text-gray-500 mt-2">Join to start learning today</p>
        </button>

        {/* Teacher Card */}
        <button 
          onClick={() => navigate('/teachersignup')}
          className="p-8 border-2 border-transparent bg-white rounded-xl shadow-sm hover:shadow-md hover:border-emerald-500 transition-all text-center group"
        >
          <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">👨‍🏫</div>
          <h2 className="text-xl font-semibold text-gray-700">I am a Teacher</h2>
          <p className="text-gray-500 mt-2">Share your knowledge with the world</p>
        </button>
      </div>
    </div>
  );
}
