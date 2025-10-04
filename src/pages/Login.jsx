import React , {useState ,  useEffect} from 'react';
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import {useAuth} from '../components/AuthContext';


const Login = () => {
     const [showPassword, setShowPassword] = useState(false);
       const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    remember: false,
  });
   const { login } = useAuth(); 
  const [loading, setLoading] = useState(false);

  // Auto redirect if already logged in
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) navigate("/home");
  }, []);

   const navigate = useNavigate();

     const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

    // simple validation
  const validate = () => {
    if (formData.username.trim() !== "emilys") {
      toast.error(`Username must be "emilys"`);
      return false;
    }
    if (!formData.email.trim()  || !/\S+@\S+\.\S+/.test(formData.email)) {
      toast.error("Valid email is required");
      return false;
    }
    if (formData.password !=="emilyspass" || formData.password.length < 8) {
      toast.error("Password must be at least 8 characters and emilyspass");
      return false;
    }
    return true;
  };

 const handleLogin = async () => {
    // 1. Get the login function from the context
   

    if (!validate()) return;

    setLoading(true);
    console.log("Remember flag at login:", formData.remember);

    try {
        const { data } = await axios.post("https://dummyjson.com/auth/login", {
            username: formData.username,
            password: formData.password,
            expiresInMins: 30,
        });

        // 🔑 KEY CHANGE: Use the context's login function
        // The context handles setting the 'user' state and the correct storage (local/session)
        login(data, formData.remember); 

        toast.success("Login successful!");
        navigate("/home", { replace: true });
    } catch (error) {
        // ... (Error handling remains the same)
        toast.error(error?.response?.data?.message || "Login failed");
    } finally {
        setLoading(false);
    }
};

  return (
  <div className={`min-h-screen ${loading ? "pointer-events-none" : "bg-gray-50"}  flex items-center justify-center p-4`}>
      <div className="w-full max-w-7xl  flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
        
        {/* Left Side - Illustration */}
        <div className="hidden  w-full lg:w-1/2 md:flex items-center justify-center">
          <div className="relative w-full max-w-md aspect-square">
            {/* Placeholder for your illustration image */}
             <img src="/Group.png" className="w-full  h-full object-cover" alt="" />
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2   ">
          <div className="bg-white rounded-3xl shadow-lg p-8 lg:p-8  w-full">
            
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl  text-gray-900 mb-2 ">
                Welcome to
              </h1>
              <h2 className="text-4xl   bg-clip-text text-[#6358DC] font-extrabold ">
                Unstop
              </h2>
            </div>

            {/* Social Login Buttons */}
            <div className="space-y-3 mb-6">
              <button className="w-full flex items-center justify-center gap-3 px-6 py-3 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-lg">
                {/* Placeholder for Google Icon */}
                <div className="w-8 h-8  rounded-full flex items-center justify-center text-xs">
                    <img src="/google.png" className='w-full h-full object-cover' alt="" />
                </div>
                <span className="font-medium text-gray-700">Login with Google</span>
              </button>

              <button className="w-full flex items-center justify-center gap-3 px-6 py-3 border-2 border-gray-200 rounded-xl hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 shadow-lg">
                {/* Placeholder for Facebook Icon */}
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs ">
                    <img src="/facebook.png" className='w-full h-full object-cover' alt="" />
                </div>
                <span className="font-medium text-gray-700">Login with Facebook</span>
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 my-6">
              <div className="flex-1 h-px bg-gray-200"></div>
              <span className="text-sm text-gray-500 font-medium">OR</span>
              <div className="flex-1 h-px bg-gray-200"></div>
            </div>

            {/* Form Fields */}
            <div className="space-y-1">
              {/* Username Field */}
           <div>
  <div className="relative ">
      <span className="absolute left-12 top-1 text-xs text-gray-500 ">User name</span>
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
      <img src="/account_circle.png" className="w-5 h-5 object-contain" alt="" />
    </div>
    <input
      type="text"
      name="username"
      value={formData.username}
      onChange={handleChange}
      placeholder="username"
      className="w-full pl-12 pr-4 py-3.5 pt-6 bg-gray-50 border-0 rounded-xl text-gray-900 font-semibold placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
    />
  </div>
</div>

{/* Email Field */}
<div>
  <div className="relative">
      <span className="absolute left-12 top-1 text-xs text-gray-500 ">Email</span>
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
      <img src="/mail.png" className="w-5 h-5 object-contain" alt="" />
    </div>
    <input
      type="email"
      name="email"
      value={formData.email}
      onChange={handleChange}
      placeholder="username@gmail.com"
      className="w-full pl-12 pr-4 py-3.5 pt-6 bg-gray-50 border-0 rounded-xl text-gray-900 font-semibold placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
    />
  </div>
</div>

{/* Password Field */}
<div>
  
  <div className="relative">
      <span className="absolute left-12 top-1 text-xs text-gray-500 ">Password</span>
    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
      <img src="/key.png" className="w-5 h-5 object-contain" alt="" />
    </div>
    <input
      type={showPassword ? "text" : "password"}
      name="password"
      value={formData.password}
      onChange={handleChange}
      placeholder="••••••••••••"
      className="w-full pl-12 pr-12 py-3.5 pt-6 bg-gray-50 border-0 rounded-xl text-gray-900 font-semibold placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all duration-200"
    />
    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
    >
       {showPassword ? (
    <EyeOff size={20} />
  ) : (
    <img src="/visibility.png" alt="Show Password" className="w-5 h-5" />
  )}
    </button>
  </div>
</div>
   {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                  name="remember"
                    type="checkbox"
                    checked={formData.remember}
                    onChange={handleChange}
              className="w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">Remember me</span>
                </label>
                <a href="#" className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                  Forgot Password?
                </a>
              </div>

              {/* Login Button */}
              <button
                type="button"
                  onClick={handleLogin}
                className="w-full flex justify-center items-center bg-[#6358DC] text-white font-semibold py-3.5 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 shadow-lg shadow-purple-500/30 mt-6 text-center blur-none"
              >
                {!loading ? "Login" : ( <div className='w-6 h-6 border-4 border-white/50 border-t-purple-600 rounded-full animate-spin  '/>)}
              </button>
            </div>

            {/* Register Link */}
            <p className="text-center text-sm text-gray-600 mt-6">
              Don't have an account?{' '}
              <a href="#" className="text-indigo-600 hover:text-indigo-700 font-semibold">
                Register
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;