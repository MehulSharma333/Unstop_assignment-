import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../components/AuthContext";

const Home = () => {
 const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
 const { logout } = useAuth(); 
const handleLogout = () => {
  
    setLoading(true);
    logout(); 

    setTimeout(() => {
        setLoading(false);
        navigate("/auth/login", { replace: true }); 
    }, 2000); // Keeping your 2-second UI delay
};

  return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-start p-4 sm:p-6 md:p-8">
      {/* Header */}
      <div className="text-center mb-8 sm:mb-18 md:mt-18  ">
        <h1 className="  text-gray-800 text-2xl sm:text-3xl md:text-4xl   mb-2">
          Welcome to
        </h1>
        <h2 className=" text-[#6358DC] text-xl md:text-5xl  font-extrabold">
          Unstop
        </h2>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-lg p-4 w-full max-w-xs">
        <div className="flex flex-col items-center gap-1">
          {/* Profile Image */}
          <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-28 md:h-28 rounded-full overflow-hidden  bg-black">
            {/* PLACEHOLDER: Add your image here */}
            <img
              src="/Profile-pic.png"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* User Info */}
          <h3 className=" text-[#6358DC] text-xl sm:text-2xl font-semibold mb-2">
            Michael Dam
          </h3>
          <p className="text-gray-600 text-sm sm:text-base ">
            example@gmail.com
          </p>
          <p className="text-gray-500 text-sm sm:text-base mb-2">
            Female
          </p>

          {/* Logout Button */}
          <button onClick={handleLogout} className="bg-[#6358DC] mt-4 hover:bg-indigo-700 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200 w-3/6 flex justify-center items-center">
            {!loading ? "Logout" : ( <div className='w-6 h-6 border-4 border-white/50 border-t-purple-600 rounded-full animate-spin  '/>)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;