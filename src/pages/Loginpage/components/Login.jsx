// import { useState } from "react";
// import { FaUser, FaLock } from "react-icons/fa";
// import { useNavigate, Link } from "react-router-dom";

// const Login = () => {
//   const [mobileNumber, setMobileNumber] = useState("");
//   const [password, setPassword] = useState("");
//   const [errors, setErrors] = useState({});
//   const [loginError, setLoginError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   const validate = () => {
//     const errors = {};
//     if (!mobileNumber.trim()) {
//       errors.mobileNumber = "Mobile number is required";
//     } else if (!/^\d{10}$/.test(mobileNumber)) {
//       errors.mobileNumber = "Mobile number must be 10 digits";
//     }

//     if (!password) {
//       errors.password = "Password is required";
//     } else if (password.length < 6) {
//       errors.password = "Password must be at least 6 characters";
//     }

//     return errors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const validationErrors = validate();
//     setErrors(validationErrors);
//     setLoginError("");

//     if (Object.keys(validationErrors).length === 0) {
//       setLoading(true);
//       try {
//         const response = await fetch("https://lawoctor.vercel.app/login", {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify({ mobile_number: mobileNumber, password }),
//         });

//         const data = await response.json();
//         setLoading(false);

//         if (response.ok) {
//           if (data.token) localStorage.setItem("token", data.token);

//           sessionStorage.setItem(
//             "user",
//             JSON.stringify({
//               mobileNumber,
//               userType: data.user_type,
//               user_id:data.user_id,
//               token: data.token,
//             })
//           );

//           console.log("Session Data:", JSON.parse(sessionStorage.getItem("user")));

//           switch (data.user_type) {
//             case "lawyer":
//               navigate("/advocate-dashboard");
//               break;
//             case "associate":
//               navigate("/associate-dashboard");
//               break;
//             case "client":
//               navigate("/home");
//               break;
//             default:
//               setLoginError("Unknown user type");
//           }
//         } else {
//           setLoginError(data.message || "Invalid mobile number or password");
//         }
//       } catch (error) {
//         setLoading(false);
//         setLoginError("Server error. Please try again later.");
//         console.error("Login error:", error);
//       }
//     }
//   };

//   return (
//     <div className="flex h-screen items-center justify-center bg-[#174C98] font-inter">
//       <div className="w-full max-w-md text-white p-8 responsive-card">
//         <h2 className="text-center text-3xl font-semibold mb-8 tracking-wide">
//           Login
//         </h2>

//         <form onSubmit={handleSubmit} className="flex flex-col gap-6">
//           <div className="flex flex-col w-full">
//             <label className="mb-1 text-white font-medium">Mobile Number</label>
//             <div className="flex items-center w-full bg-gray-200 rounded-md px-3 py-2 text-blue-900 focus-within:ring-2 focus-within:ring-blue-400">
//               <FaUser className="mr-3 text-gray-600" />
//               <input
//                 type="text"
//                 placeholder="Enter your mobile number"
//                 value={mobileNumber}
//                 onChange={(e) => setMobileNumber(e.target.value)}
//                 className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-500"
//               />
//             </div>
//             {errors.mobileNumber && (
//               <span className="text-red-500 text-sm mt-1">
//                 {errors.mobileNumber}
//               </span>
//             )}
//           </div>

//           <div className="flex flex-col w-full">
//             <label className="mb-1 text-white font-medium">Password</label>
//             <div className="flex items-center w-full bg-gray-200 rounded-md px-3 py-2 text-blue-900 focus-within:ring-2 focus-within:ring-blue-400">
//               <FaLock className="mr-3 text-gray-600" />
//               <input
//                 type="password"
//                 placeholder="Enter your password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-500"
//               />
//             </div>
//             {errors.password && (
//               <span className="text-red-500 text-sm mt-1">
//                 {errors.password}
//               </span>
//             )}
//           </div>

//           {loginError && (
//             <div className="text-red-500 text-center text-sm mt-2">
//               {loginError}
//             </div>
//           )}

//           <div className="flex justify-between w-full text-sm text-white">
//             <label className="flex items-center gap-2">
//               <input type="checkbox" className="accent-blue-500" />
//               Remember me
//             </label>
//             <Link to="/forgor" className="hover:underline">
//               Forgot Password
//             </Link>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-3 rounded-md bg-gray-200 text-blue-900 font-semibold hover:bg-gray-300 transition-all ${
//               loading ? "opacity-70 cursor-not-allowed" : ""
//             }`}
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>

//           <div className="text-center mt-4 text-[16px]">
//             Don’t have an account?{" "}
//             <Link
//               to="/register"
//               className="text-yellow-300 font-semibold hover:underline"
//             >
//               Register
//             </Link>
//           </div>

      
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;
import { useState } from "react";
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validate = () => {
    const errors = {};
    if (!mobileNumber.trim()) {
      errors.mobileNumber = "Mobile number is required";
    } else if (!/^\d{10}$/.test(mobileNumber)) {
      errors.mobileNumber = "Mobile number must be 10 digits";
    }

    if (!password) {
      errors.password = "Password is required";
    } else if (password.length < 6) {
      errors.password = "Password must be at least 6 characters";
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setLoginError("");

    if (Object.keys(validationErrors).length === 0) {
      setLoading(true);
      try {
        const response = await fetch("https://lawoctor.vercel.app/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mobile_number: mobileNumber, password }),
        });

        const data = await response.json();
        setLoading(false);

        if (response.ok) {
          if (data.token) localStorage.setItem("token", data.token);

          sessionStorage.setItem(
            "user",
            JSON.stringify({
              mobileNumber,
              userType: data.user_type,
              user_id: data.user_id,
              token: data.token,
            })
          );

          switch (data.user_type) {
            case "lawyer":
              navigate("/advocate-dashboard");
              break;
            case "associate":
              navigate("/associate-dashboard");
              break;
            case "client":
              navigate("/home");
              break;
            default:
              setLoginError("Unknown user type");
          }
        } else {
          setLoginError(data.message || "Invalid mobile number or password");
        }
      } catch (error) {
        setLoading(false);
        setLoginError("Server error. Please try again later.");
        console.error("Login error:", error);
      }
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-[#174C98] font-inter">
      <div className="w-full max-w-md text-white p-8 responsive-card">
        <h2 className="text-center text-3xl font-semibold mb-8 tracking-wide">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Mobile Number */}
          <div className="flex flex-col w-full">
            <label className="mb-1 text-white font-medium">Mobile Number</label>
            <div className="flex items-center w-full bg-gray-200 rounded-md px-3 py-2 text-blue-900 focus-within:ring-2 focus-within:ring-blue-400">
              <FaUser className="mr-3 text-gray-600" />
              <input
                type="text"
                placeholder="Enter your mobile number"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-500"
              />
            </div>
            {errors.mobileNumber && (
              <span className="text-red-500 text-sm mt-1">
                {errors.mobileNumber}
              </span>
            )}
          </div>

          {/* Password Field with Eye Icon */}
          <div className="flex flex-col w-full">
            <label className="mb-1 text-white font-medium">Password</label>
            <div className="flex items-center w-full bg-gray-200 rounded-md px-3 py-2 text-blue-900 focus-within:ring-2 focus-within:ring-blue-400">
              <FaLock className="mr-3 text-gray-600" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent outline-none text-gray-800 placeholder-gray-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="ml-2 text-gray-600 focus:outline-none"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && (
              <span className="text-red-500 text-sm mt-1">
                {errors.password}
              </span>
            )}
          </div>

          {/* Error Message */}
          {loginError && (
            <div className="text-red-500 text-center text-sm mt-2">
              {loginError}
            </div>
          )}

          {/* Remember Me & Forgot Password */}
          <div className="flex justify-between w-full text-sm text-white">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="accent-blue-500" />
              Remember me
            </label>
            <Link to="/forgor" className="hover:underline">
              Forgot Password
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 rounded-md bg-gray-200 text-blue-900 font-semibold hover:bg-gray-300 transition-all ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Register Link */}
          <div className="text-center mt-4 text-[16px]">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="text-yellow-300 font-semibold hover:underline"
            >
              Register
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
