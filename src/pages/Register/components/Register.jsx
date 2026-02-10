// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     userType: "User",
//     name: "",
//     email: "",
//     mobile: "",
//     password: "",
//     confirmPassword: "",
//     barCouncilNumber: "",
//     dob: "",
//     address1: "",
//     address2: "",
//     city: "",
//     state: "",
//     pincode: "",
//     referredBy: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [apiMessage, setApiMessage] = useState("");

//   const navigate = useNavigate(); // Added for redirection

//   const mobileRegex = /^[0-9]{10}$/;
//   const pincodeRegex = /^[0-9]{6}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   const isAdvocate = formData.userType === "Advocate";

//   const validateForm = () => {
//     let newErrors = {};
//     let isValid = true;

//     const requiredFields = [
//       "name",
//       "mobile",
//       "password",
//       "confirmPassword",
//       "address1",
//       "city",
//       "pincode",
//       "referredBy",
//       "email",
//       "dob",
//     ];

//     requiredFields.forEach((field) => {
//       if (!formData[field]) {
//         newErrors[field] = "This field is required.";
//         isValid = false;
//       } else if (
//         field !== "dob" &&
//         field !== "mobile" &&
//         field !== "pincode" &&
//         formData[field].length < 6
//       ) {
//         newErrors[field] = "Minimum 6 characters required.";
//         isValid = false;
//       }
//     });

//     if (formData.mobile && !mobileRegex.test(formData.mobile)) {
//       newErrors.mobile = "Mobile must be exactly 10 digits.";
//       isValid = false;
//     }

//     if (formData.pincode && !pincodeRegex.test(formData.pincode)) {
//       newErrors.pincode = "Pincode must be exactly 6 digits.";
//       isValid = false;
//     }

//     if (formData.email && !emailRegex.test(formData.email)) {
//       newErrors.email = "Please enter a valid email address.";
//       isValid = false;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match.";
//       isValid = false;
//     }

//     if (!formData.state) {
//       newErrors.state = "Please select a state.";
//       isValid = false;
//     }

//     setErrors(newErrors);
//     return isValid;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "userType") {
//       setFormData((prevFormData) => ({
//         ...prevFormData,
//         [name]: value,
//         barCouncilNumber:
//           value !== "Advocate" ? "" : prevFormData.barCouncilNumber,
//       }));
//       if (value !== "Advocate") {
//         setErrors((prevErrors) => {
//           const { barCouncilNumber, ...rest } = prevErrors;
//           return rest;
//         });
//       }
//     } else if (name === "mobile" || name === "pincode") {
//       if (/^\d*$/.test(value) || value === "") {
//         setFormData({ ...formData, [name]: value });
//       }
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }

//     setErrors((prevErrors) => ({ ...prevErrors, [name]: null }));
//   };

//   const getUserTypeId = () => {
//     switch (formData.userType) {
//       case "User":
//         return 1;
//       case "Advocate":
//         return 2;
//       case "Associate":
//         return 3;
//       default:
//         return 1;
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!validateForm()) return;

//     const payload = {
//       user_type: getUserTypeId(),
//       name: formData.name,
//       mobile_number: formData.mobile,
//       email: formData.email,
//       password: formData.password,
//       profession: isAdvocate ? "Lawyer" : "User",
//       address1: formData.address1,
//       address2: formData.address2,
//       state: formData.state,
//       city: formData.city,
//       pincode: formData.pincode,
//       referred_by: formData.referredBy,
//     };

//     try {
//       setLoading(true);
//       setApiMessage("");

//       const response = await fetch("https://lawoctor.vercel.app/new_registration", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });

//       const data = await response.json();
//       setLoading(false);

//       if (response.ok) {
//         setApiMessage("Registration Successful ✅");
//         console.log("Response:", data);

//         // Navigate to login page immediately after successful registration
//         navigate("/");
//       } else {
//         setApiMessage(data.message || "Registration failed ❌");
//       }
//     } catch (error) {
//       setLoading(false);
//       console.error("Error:", error);
//       setApiMessage("Something went wrong. Please try again ❌");
//     }
//   };

//   const ErrorMessage = ({ error }) =>
//     error ? <div className="text-red-400 text-sm mt-1">{error}</div> : null;

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-[#174C98]">
//       <form onSubmit={handleSubmit} className="text-white p-8 w-full max-w-4xl">
//         <div className="text-2xl font-semibold text-center mb-2">
//           Registration Form
//         </div>

//         <div className="">
//           <label className="block mb-1">Select Type</label>
//           <select
//             name="userType"
//             value={formData.userType}
//             onChange={handleChange}
//             className="p-2 bg-white rounded text-black w-64"
//           >
//             <option value="User">Client</option>
//             <option value="Associate">Associate</option>
//             <option value="Advocate">Advocate</option>
//           </select>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//           {/* Name */}
//           <div>
//             <label className="block mb-1">Name <span className="text-red-500">*</span></label>
//             <input
//               type="text"
//               name="name"
//               placeholder="Name"
//               value={formData.name}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.name ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.name} />
//           </div>

//           {/* Mobile */}
//           <div>
//             <label className="block mb-1">Mobile <span className="text-red-500">*</span></label>
//             <input
//               type="text"
//               name="mobile"
//               placeholder="Mobile Number"
//               value={formData.mobile}
//               onChange={handleChange}
//               maxLength="10"
//               className={`p-2 bg-white rounded text-black w-full ${errors.mobile ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.mobile} />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block mb-1">Email <span className="text-red-500">*</span></label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Email ID"
//               value={formData.email}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.email ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.email} />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block mb-1">Password <span className="text-red-500">*</span></label>
//             <input
//               type="password"
//               name="password"
//               placeholder="Password"
//               value={formData.password}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.password ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.password} />
//           </div>

//           {/* Confirm Password */}
//           <div>
//             <label className="block mb-1">Confirm Password <span className="text-red-500">*</span></label>
//             <input
//               type="password"
//               name="confirmPassword"
//               placeholder="Confirm Password"
//               value={formData.confirmPassword}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.confirmPassword ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.confirmPassword} />
//           </div>

//           {/* Bar Council Number (for Advocate only) */}
//           {isAdvocate && (
//             <div>
//               <label className="block mb-1">Bar Council Number <span className="text-red-500">*</span></label>
//               <input
//                 type="text"
//                 name="barCouncilNumber"
//                 placeholder="Bar Council Number"
//                 value={formData.barCouncilNumber}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full max-w-sm ${errors.barCouncilNumber ? "border border-red-500" : ""}`}
//               />
//               <ErrorMessage error={errors.barCouncilNumber} />
//             </div>
//           )}

//           {/* DOB */}
//           <div>
//             <label className="block mb-1">Date of Birth <span className="text-red-500">*</span></label>
//             <input
//               type="date"
//               name="dob"
//               value={formData.dob}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.dob ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.dob} />
//           </div>

//           {/* Address1 */}
//           <div>
//             <label className="block mb-1">Address 1 <span className="text-red-500">*</span></label>
//             <input
//               type="text"
//               name="address1"
//               placeholder="Address 1"
//               value={formData.address1}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.address1 ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.address1} />
//           </div>

//           {/* Address2 */}
//           <div>
//             <label className="block mb-1">Address 2</label>
//             <input
//               type="text"
//               name="address2"
//               placeholder="Address 2"
//               value={formData.address2}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.address2 ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.address2} />
//           </div>

//           {/* City */}
//           <div>
//             <label className="block mb-1">City <span className="text-red-500">*</span></label>
//             <input
//               type="text"
//               name="city"
//               placeholder="City"
//               value={formData.city}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.city ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.city} />
//           </div>

//           {/* State */}
//           <div>
//             <label className="block mb-1">State <span className="text-red-500">*</span></label>
//             <select
//               name="state"
//               value={formData.state}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.state ? "border border-red-500" : ""}`}
//             >
//               <option value="">Select State</option>
//               <option value="Tamil Nadu">Tamil Nadu</option>
//               <option value="Kerala">Kerala</option>
//               <option value="Karnataka">Karnataka</option>
//             </select>
//             <ErrorMessage error={errors.state} />
//           </div>

//           {/* Pincode */}
//           <div>
//             <label className="block mb-1">Pincode <span className="text-red-500">*</span></label>
//             <input
//               type="text"
//               name="pincode"
//               placeholder="Pincode"
//               value={formData.pincode}
//               onChange={handleChange}
//               maxLength="6"
//               className={`p-2 bg-white rounded text-black w-full ${errors.pincode ? "border border-red-500" : ""}`}
//             />
//             <ErrorMessage error={errors.pincode} />
//           </div>

//           {/* Referred By */}
//           <div>
//             <label className="block mb-1">Referred By <span className="text-red-500">*</span></label>
//             <select
//               name="referredBy"
//               value={formData.referredBy}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${errors.referredBy ? "border border-red-500" : ""}`}
//             >
//               <option value="">Select From Drop Down</option>
//               <option value="Walkin">Walkin</option>
//               <option value="Social Media">Social Media</option>
//               <option value="Print Media">Print Media</option>
//               <option value="Youtube">Youtube</option>
//               <option value="Agent">Agent</option>
//             </select>
//             <ErrorMessage error={errors.referredBy} />
//           </div>
//         </div>

//         {/* Submit Button */}
//         <div className="flex justify-center mt-4">
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-white text-blue-800 px-8 py-2 rounded font-semibold hover:bg-gray-200 transition duration-150"
//           >
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </div>

//         {apiMessage && (
//           <p className="text-center mt-4 text-yellow-300">{apiMessage}</p>
//         )}

//         <div className="text-center text-[16px] mt-3">
//           <p>
//             Already have an account?{" "}
//             <Link
//               to="/"
//               className="text-yellow-300 font-semibold hover:underline"
//             >
//               Login
//             </Link>
//           </p>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Register;


// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     userType: "User",
//     name: "",
//     email: "",
//     mobile: "",
//     password: "",
//     confirmPassword: "",
//     barCouncilNumber: "",
//     dob: "",
//     address1: "",
//     address2: "",
//     city: "",
//     state: "",
//     pincode: "",
//     referredBy: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [apiMessage, setApiMessage] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const navigate = useNavigate();

//   const mobileRegex = /^[0-9]{10}$/;
//   const pincodeRegex = /^[0-9]{6}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   const isAdvocate = formData.userType === "Advocate";

//   const validateForm = () => {
//     let newErrors = {};
//     let isValid = true;

//     const requiredFields = [
//       "name",
//       "mobile",
//       "password",
//       "confirmPassword",
//       "address1",
//       "city",
//       "pincode",
//       "referredBy",
//       "email",
//       "dob",
//     ];

//     requiredFields.forEach((field) => {
//       if (!formData[field]) {
//         newErrors[field] = "This field is required.";
//         isValid = false;
//       }
//     });

//     // Name min 3 characters
//     if (formData.name && formData.name.length < 3) {
//       newErrors.name = "Minimum 3 characters required.";
//       isValid = false;
//     }

//     if (formData.mobile && !mobileRegex.test(formData.mobile)) {
//       newErrors.mobile = "Mobile must be exactly 10 digits.";
//       isValid = false;
//     }

//     if (formData.pincode && !pincodeRegex.test(formData.pincode)) {
//       newErrors.pincode = "Pincode must be exactly 6 digits.";
//       isValid = false;
//     }

//     if (formData.email && !emailRegex.test(formData.email)) {
//       newErrors.email = "Please enter a valid email address.";
//       isValid = false;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match.";
//       isValid = false;
//     }

//     if (!formData.state) {
//       newErrors.state = "Please select a state.";
//       isValid = false;
//     }

//     setErrors(newErrors);
//     return isValid;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "userType") {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: value,
//         barCouncilNumber: value !== "Advocate" ? "" : prev.barCouncilNumber,
//       }));
//       if (value !== "Advocate") {
//         setErrors((prev) => {
//           const { barCouncilNumber, ...rest } = prev;
//           return rest;
//         });
//       }
//     } else if (name === "mobile" || name === "pincode") {
//       if (/^\d*$/.test(value) || value === "") {
//         setFormData({ ...formData, [name]: value });
//       }
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }

//     setErrors((prev) => ({ ...prev, [name]: null }));
//   };

//   const getUserTypeId = () => {
//     switch (formData.userType) {
//       case "User":
//         return 1;
//       case "Advocate":
//         return 2;
//       case "Associate":
//         return 3;
//       default:
//         return 1;
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     const payload = {
//       user_type: getUserTypeId(),
//       name: formData.name,
//       mobile_number: formData.mobile,
//       email: formData.email,
//       password: formData.password,
//       profession: isAdvocate ? "Lawyer" : "User",
//       address1: formData.address1,
//       address2: formData.address2,
//       state: formData.state,
//       city: formData.city,
//       pincode: formData.pincode,
//       referred_by: formData.referredBy,
//     };

//     try {
//       setLoading(true);
//       setApiMessage("");

//       const response = await fetch(
//         "https://lawoctor.vercel.app/new_registration",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         }
//       );

//       const data = await response.json();
//       setLoading(false);

//       if (response.ok) {
//         setApiMessage("Registration Successful ✅");
//         navigate("/");
//       } else {
//         if (
//           data.message?.toLowerCase().includes("mobile") ||
//           data.message?.toLowerCase().includes("already")
//         ) {
//           setApiMessage("This mobile number or email is already registered ❌");
//         } else {
//           setApiMessage(data.message || "Registration failed ❌");
//         }
//       }
//     } catch (error) {
//       setLoading(false);
//       console.error("Error:", error);
//       setApiMessage("Server error. Please try again later ❌");
//     }
//   };

//   const ErrorMessage = ({ error }) =>
//     error ? <div className="text-red-400 text-sm mt-1">{error}</div> : null;

//   const indianStates = [
//     "Andhra Pradesh",
//     "Arunachal Pradesh",
//     "Assam",
//     "Bihar",
//     "Chhattisgarh",
//     "Delhi",
//     "Goa",
//     "Gujarat",
//     "Haryana",
//     "Himachal Pradesh",
//     "Jharkhand",
//     "Karnataka",
//     "Kerala",
//     "Madhya Pradesh",
//     "Maharashtra",
//     "Manipur",
//     "Meghalaya",
//     "Mizoram",
//     "Nagaland",
//     "Odisha",
//     "Punjab",
//     "Rajasthan",
//     "Sikkim",
//     "Tamil Nadu",
//     "Telangana",
//     "Tripura",
//     "Uttar Pradesh",
//     "Uttarakhand",
//     "West Bengal",
//   ];

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-[#174C98]">
//       <form onSubmit={handleSubmit} className="text-white p-8 w-full max-w-4xl">
//         <div className="text-2xl font-semibold text-center mb-2">
//           Registration Form
//         </div>

//         <div className="">
//           <label className="block mb-1">Select Type</label>
//           <select
//             name="userType"
//             value={formData.userType}
//             onChange={handleChange}
//             className="p-2 bg-white rounded text-black w-64"
//           >
//             <option value="User">Client</option>
//             <option value="Associate">Associate</option>
//             <option value="Advocate">Advocate</option>
//           </select>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//           {/* Name */}
//           <div>
//             <label className="block mb-1">
//               Name <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               value={formData.name}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.name ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.name} />
//           </div>

//           {/* Mobile with Country Code */}
//           <div>
//             <label className="block mb-1">
//               Mobile (+91) <span className="text-red-500">*</span>
//             </label>
//             <div className="flex items-center">
//               <span className="bg-gray-200 text-black px-2 py-2 rounded-l">
//                 +91
//               </span>
//               <input
//                 type="text"
//                 name="mobile"
//                 placeholder="10-digit number"
//                 value={formData.mobile}
//                 onChange={handleChange}
//                 maxLength="10"
//                 className={`p-2 bg-white rounded-r text-black w-full ${
//                   errors.mobile ? "border border-red-500" : ""
//                 }`}
//               />
//             </div>
//             <ErrorMessage error={errors.mobile} />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block mb-1">
//               Email <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Email ID"
//               value={formData.email}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.email ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.email} />
//           </div>

//           {/* Password with Eye */}
//           <div>
//             <label className="block mb-1">
//               Password <span className="text-red-500">*</span>
//             </label>
//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full ${
//                   errors.password ? "border border-red-500" : ""
//                 }`}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-2 text-gray-600"
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             <ErrorMessage error={errors.password} />
//           </div>

//           {/* Confirm Password */}
//           <div>
//             <label className="block mb-1">
//               Confirm Password <span className="text-red-500">*</span>
//             </label>
//             <div className="relative">
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 name="confirmPassword"
//                 placeholder="Confirm Password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full ${
//                   errors.confirmPassword ? "border border-red-500" : ""
//                 }`}
//               />
//               <button
//                 type="button"
//                 onClick={() =>
//                   setShowConfirmPassword(!showConfirmPassword)
//                 }
//                 className="absolute right-3 top-2 text-gray-600"
//               >
//                 {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             <ErrorMessage error={errors.confirmPassword} />
//           </div>

//           {/* Bar Council Number (Advocate only) */}
//           {isAdvocate && (
//             <div>
//               <label className="block mb-1">
//                 Bar Council Number <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="barCouncilNumber"
//                 placeholder="Bar Council Number"
//                 value={formData.barCouncilNumber}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full ${
//                   errors.barCouncilNumber ? "border border-red-500" : ""
//                 }`}
//               />
//               <ErrorMessage error={errors.barCouncilNumber} />
//             </div>
//           )}

//           {/* DOB */}
//           <div>
//             <label className="block mb-1">
//               Date of Birth <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="date"
//               name="dob"
//               value={formData.dob}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.dob ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.dob} />
//           </div>

//           {/* Address 1 */}
//           <div>
//             <label className="block mb-1">
//               Address 1 <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="address1"
//               placeholder="Address 1"
//               value={formData.address1}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.address1 ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.address1} />
//           </div>

//           {/* Address 2 */}
//           <div>
//             <label className="block mb-1">Address 2</label>
//             <input
//               type="text"
//               name="address2"
//               placeholder="Address 2"
//               value={formData.address2}
//               onChange={handleChange}
//               className="p-2 bg-white rounded text-black w-full"
//             />
//           </div>

//           {/* City */}
//           <div>
//             <label className="block mb-1">
//               City <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="city"
//               placeholder="City"
//               value={formData.city}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.city ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.city} />
//           </div>

//           {/* State */}
//           <div>
//             <label className="block mb-1">
//               State <span className="text-red-500">*</span>
//             </label>
//             <select
//               name="state"
//               value={formData.state}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.state ? "border border-red-500" : ""
//               }`}
//             >
//               <option value="">Select State</option>
//               {indianStates.map((state) => (
//                 <option key={state} value={state}>
//                   {state}
//                 </option>
//               ))}
//             </select>
//             <ErrorMessage error={errors.state} />
//           </div>

//           {/* Pincode */}
//           <div>
//             <label className="block mb-1">
//               Pincode <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="pincode"
//               placeholder="Pincode"
//               value={formData.pincode}
//               onChange={handleChange}
//               maxLength="6"
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.pincode ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.pincode} />
//           </div>

//           {/* Referred By */}
//           <div>
//             <label className="block mb-1">
//               Referral ID / Source <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="referredBy"
//               placeholder="Enter referral ID or source"
//               value={formData.referredBy}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.referredBy ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.referredBy} />
//           </div>
//         </div>

//         {/* Submit Button */}
//         <div className="flex justify-center mt-4">
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-white text-blue-800 px-8 py-2 rounded font-semibold hover:bg-gray-200 transition duration-150"
//           >
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </div>

//         {apiMessage && (
//           <p className="text-center mt-4 text-yellow-300">{apiMessage}</p>
//         )}

//         <div className="text-center text-[16px] mt-3">
//           <p>
//             Already have an account?{" "}
//             <Link
//               to="/"
//               className="text-yellow-300 font-semibold hover:underline"
//             >
//               Login
//             </Link>
//           </p>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Register;

// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     userType: "User",
//     name: "",
//     email: "",
//     mobile: "",
//     password: "",
//     confirmPassword: "",
//     barCouncilNumber: "",
//     dob: "",
//     address1: "",
//     address2: "",
//     city: "",
//     state: "",
//     pincode: "",
//     referredBy: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [apiMessage, setApiMessage] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const navigate = useNavigate();

//   const mobileRegex = /^[0-9]{10}$/;
//   const pincodeRegex = /^[0-9]{6}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   const isAdvocate = formData.userType === "Advocate";

//   const validateForm = () => {
//     let newErrors = {};
//     let isValid = true;

//     const requiredFields = [
//       "name",
//       "mobile",
//       "password",
//       "confirmPassword",
//       "address1",
//       "city",
//       "pincode",
//       "referredBy",
//       "email",
//       "dob",
//     ];

//     requiredFields.forEach((field) => {
//       if (!formData[field]) {
//         newErrors[field] = "This field is required.";
//         isValid = false;
//       }
//     });

//     if (formData.name && formData.name.length < 3) {
//       newErrors.name = "Minimum 3 characters required.";
//       isValid = false;
//     }

//     if (formData.mobile && !mobileRegex.test(formData.mobile)) {
//       newErrors.mobile = "Mobile must be exactly 10 digits.";
//       isValid = false;
//     }

//     if (formData.pincode && !pincodeRegex.test(formData.pincode)) {
//       newErrors.pincode = "Pincode must be exactly 6 digits.";
//       isValid = false;
//     }

//     if (formData.email && !emailRegex.test(formData.email)) {
//       newErrors.email = "Please enter a valid email address.";
//       isValid = false;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match.";
//       isValid = false;
//     }

//     if (!formData.state) {
//       newErrors.state = "Please select a state.";
//       isValid = false;
//     }

//     setErrors(newErrors);
//     return isValid;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "userType") {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: value,
//         barCouncilNumber: value !== "Advocate" ? "" : prev.barCouncilNumber,
//       }));
//       if (value !== "Advocate") {
//         setErrors((prev) => {
//           const { barCouncilNumber, ...rest } = prev;
//           return rest;
//         });
//       }
//     } else if (name === "mobile" || name === "pincode") {
//       if (/^\d*$/.test(value) || value === "") {
//         setFormData({ ...formData, [name]: value });
//       }
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }

//     setErrors((prev) => ({ ...prev, [name]: null }));
//   };

//   const getUserTypeId = () => {
//     switch (formData.userType) {
//       case "User":
//         return 1;
//       case "Advocate":
//         return 2;
//       case "Associate":
//         return 3;
//       default:
//         return 1;
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     const payload = {
//       user_type: getUserTypeId(),
//       name: formData.name,
//       mobile_number: formData.mobile,
//       email: formData.email,
//       password: formData.password,
//       profession: isAdvocate ? "Lawyer" : "User",
//       address1: formData.address1,
//       address2: formData.address2,
//       state: formData.state,
//       city: formData.city,
//       pincode: formData.pincode,
//       referred_by: formData.referredBy,
//     };

//     try {
//       setLoading(true);
//       setApiMessage("");

//       const response = await fetch(
//         "https://lawoctor.vercel.app/new_registration",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         }
//       );

//       const data = await response.json();
//       setLoading(false);

//       if (response.ok) {
//         setApiMessage("Registration Successful ✅");
//         alert("Registration Successful ✅");
//         navigate("/");
//       } else {
//         const msg = data.message?.toLowerCase() || "";
//         if (msg.includes("mobile") || msg.includes("already")) {
//           const alertMsg = "This mobile number or email is already registered ❌";
//           setApiMessage(alertMsg);
//           alert(alertMsg); // 🔔 Show popup alert here
//         } else {
//           const alertMsg = data.message || "Registration failed ❌";
//           setApiMessage(alertMsg);
//           alert(alertMsg); // 🔔 Show alert for other server errors
//         }
//       }
//     } catch (error) {
//       setLoading(false);
//       console.error("Error:", error);
//       const alertMsg = "Server error. Please try again later ❌";
//       setApiMessage(alertMsg);
//       alert(alertMsg);
//     }
//   };

//   const ErrorMessage = ({ error }) =>
//     error ? <div className="text-red-400 text-sm mt-1">{error}</div> : null;

//   const indianStates = [
//     "Andhra Pradesh",
//     "Arunachal Pradesh",
//     "Assam",
//     "Bihar",
//     "Chhattisgarh",
//     "Delhi",
//     "Goa",
//     "Gujarat",
//     "Haryana",
//     "Himachal Pradesh",
//     "Jharkhand",
//     "Karnataka",
//     "Kerala",
//     "Madhya Pradesh",
//     "Maharashtra",
//     "Manipur",
//     "Meghalaya",
//     "Mizoram",
//     "Nagaland",
//     "Odisha",
//     "Punjab",
//     "Rajasthan",
//     "Sikkim",
//     "Tamil Nadu",
//     "Telangana",
//     "Tripura",
//     "Uttar Pradesh",
//     "Uttarakhand",
//     "West Bengal",
//   ];

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-[#174C98]">
//       <form onSubmit={handleSubmit} className="text-white p-8 w-full max-w-4xl">
//         <div className="text-2xl font-semibold text-center mb-2">
//           Registration Form
//         </div>

//         <div className="">
//           <label className="block mb-1">Select Type</label>
//           <select
//             name="userType"
//             value={formData.userType}
//             onChange={handleChange}
//             className="p-2 bg-white rounded text-black w-64"
//           >
//             <option value="User">Client</option>
//             <option value="Associate">Associate</option>
//             <option value="Advocate">Advocate</option>
//           </select>
//         </div>

//         {/* --- Rest of your input fields remain unchanged --- */}

//         <div className="flex justify-center mt-4">
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-white text-blue-800 px-8 py-2 rounded font-semibold hover:bg-gray-200 transition duration-150"
//           >
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </div>

//         {apiMessage && (
//           <p className="text-center mt-4 text-yellow-300">{apiMessage}</p>
//         )}

//         <div className="text-center text-[16px] mt-3">
//           <p>
//             Already have an account?{" "}
//             <Link
//               to="/"
//               className="text-yellow-300 font-semibold hover:underline"
//             >
//               Login
//             </Link>
//           </p>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Register;



// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// const Register = () => {
//   const [formData, setFormData] = useState({
//     userType: "User",
//     name: "",
//     email: "",
//     mobile: "",
//     password: "",
//     confirmPassword: "",
//     barCouncilNumber: "",
//     dob: "",
//     address1: "",
//     address2: "",
//     city: "",
//     state: "",
//     pincode: "",
//     referredBy: "",
//   });

//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [apiMessage, setApiMessage] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const navigate = useNavigate();

//   const mobileRegex = /^[0-9]{10}$/;
//   const pincodeRegex = /^[0-9]{6}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   const isAdvocate = formData.userType === "Advocate";

//   const validateForm = () => {
//     let newErrors = {};
//     let isValid = true;

//     const requiredFields = [
//       "name",
//       "mobile",
//       "password",
//       "confirmPassword",
//       "address1",
//       "city",
//       "pincode",
//       "referredBy",
//       "email",
//       "dob",
//     ];

//     requiredFields.forEach((field) => {
//       if (!formData[field]) {
//         newErrors[field] = "This field is required.";
//         isValid = false;
//       }
//     });

//     if (formData.name && formData.name.length < 3) {
//       newErrors.name = "Minimum 3 characters required.";
//       isValid = false;
//     }

//     if (formData.mobile && !mobileRegex.test(formData.mobile)) {
//       newErrors.mobile = "Mobile must be exactly 10 digits.";
//       isValid = false;
//     }

//     if (formData.pincode && !pincodeRegex.test(formData.pincode)) {
//       newErrors.pincode = "Pincode must be exactly 6 digits.";
//       isValid = false;
//     }

//     if (formData.email && !emailRegex.test(formData.email)) {
//       newErrors.email = "Please enter a valid email address.";
//       isValid = false;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match.";
//       isValid = false;
//     }

//     if (!formData.state) {
//       newErrors.state = "Please select a state.";
//       isValid = false;
//     }

//     setErrors(newErrors);
//     return isValid;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "userType") {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: value,
//         barCouncilNumber: value !== "Advocate" ? "" : prev.barCouncilNumber,
//       }));
//       if (value !== "Advocate") {
//         setErrors((prev) => {
//           const { barCouncilNumber, ...rest } = prev;
//           return rest;
//         });
//       }
//     } else if (name === "mobile" || name === "pincode") {
//       if (/^\d*$/.test(value) || value === "") {
//         setFormData({ ...formData, [name]: value });
//       }
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }

//     setErrors((prev) => ({ ...prev, [name]: null }));
//   };

//   const getUserTypeId = () => {
//     switch (formData.userType) {
//       case "User":
//         return 1;
//       case "Advocate":
//         return 2;
//       case "Associate":
//         return 3;
//       default:
//         return 1;
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     const payload = {
//       user_type: getUserTypeId(),
//       name: formData.name,
//       mobile_number: formData.mobile,
//       email: formData.email,
//       password: formData.password,
//       profession: isAdvocate ? "Lawyer" : "User",
//       address1: formData.address1,
//       address2: formData.address2,
//       state: formData.state,
//       city: formData.city,
//       pincode: formData.pincode,
//       referred_by: formData.referredBy,
//     };

//     try {
//       setLoading(true);
//       setApiMessage("");

//       const response = await fetch(
//         "https://lawoctor.vercel.app/new_registration",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         }
//       );

//       const data = await response.json();
//       setLoading(false);

//       if (response.ok) {
//         setApiMessage("Registration Successful ✅");
//         alert("Registration Successful ✅");
//         navigate("/");
//       } else {
//         const msg = data.message?.toLowerCase() || "";
//         if (msg.includes("mobile") || msg.includes("already")) {
//           const alertMsg = "This mobile number or email is already registered ❌";
//           setApiMessage(alertMsg);
//           alert(alertMsg);
//         } else {
//           const alertMsg = data.message || "Mobile number already exists ❌";
//           setApiMessage(alertMsg);
//           alert(alertMsg);
//         }
//       }
//     } catch (error) {
//       setLoading(false);
//       console.error("Error:", error);
//       const alertMsg = "Server error. Please try again later ❌";
//       setApiMessage(alertMsg);
//       alert(alertMsg);
//     }
//   };

//   const ErrorMessage = ({ error }) =>
//     error ? <div className="text-red-400 text-sm mt-1">{error}</div> : null;

//   const indianStates = [
//     "Andhra Pradesh",
//     "Arunachal Pradesh",
//     "Assam",
//     "Bihar",
//     "Chhattisgarh",
//     "Delhi",
//     "Goa",
//     "Gujarat",
//     "Haryana",
//     "Himachal Pradesh",
//     "Jharkhand",
//     "Karnataka",
//     "Kerala",
//     "Madhya Pradesh",
//     "Maharashtra",
//     "Manipur",
//     "Meghalaya",
//     "Mizoram",
//     "Nagaland",
//     "Odisha",
//     "Punjab",
//     "Rajasthan",
//     "Sikkim",
//     "Tamil Nadu",
//     "Telangana",
//     "Tripura",
//     "Uttar Pradesh",
//     "Uttarakhand",
//     "West Bengal",
//   ];

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-[#174C98]">
//       <form
//         onSubmit={handleSubmit}
//         className="text-white p-8 w-full max-w-4xl rounded-lg shadow-lg"
//       >
//         <div className="text-2xl font-semibold text-center mb-4">
//           Registration Form
//         </div>

//         <div>
//           <label className="block mb-1">Select Type</label>
//           <select
//             name="userType"
//             value={formData.userType}
//             onChange={handleChange}
//             className="p-2 bg-white rounded text-black w-64"
//           >
//             <option value="User">Client</option>
//             <option value="Associate">Associate</option>
//             <option value="Advocate">Advocate</option>
//           </select>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//           {/* Name */}
//           <div>
//             <label className="block mb-1">
//               Name <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               value={formData.name}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.name ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.name} />
//           </div>

//           {/* Mobile */}
//           <div>
//             <label className="block mb-1">
//               Mobile (+91) <span className="text-red-500">*</span>
//             </label>
//             <div className="flex items-center">
//               <span className="bg-gray-200 text-black px-2 py-2 rounded-l">
//                 +91
//               </span>
//               <input
//                 type="text"
//                 name="mobile"
//                 placeholder="10-digit number"
//                 value={formData.mobile}
//                 onChange={handleChange}
//                 maxLength="10"
//                 className={`p-2 bg-white rounded-r text-black w-full ${
//                   errors.mobile ? "border border-red-500" : ""
//                 }`}
//               />
//             </div>
//             <ErrorMessage error={errors.mobile} />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block mb-1">
//               Email <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Email ID"
//               value={formData.email}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.email ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.email} />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block mb-1">
//               Password <span className="text-red-500">*</span>
//             </label>
//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full ${
//                   errors.password ? "border border-red-500" : ""
//                 }`}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-2 text-gray-600"
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             <ErrorMessage error={errors.password} />
//           </div>

//           {/* Confirm Password */}
//           <div>
//             <label className="block mb-1">
//               Confirm Password <span className="text-red-500">*</span>
//             </label>
//             <div className="relative">
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 name="confirmPassword"
//                 placeholder="Confirm Password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full ${
//                   errors.confirmPassword ? "border border-red-500" : ""
//                 }`}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowConfirmPassword(!showConfirmPassword)}
//                 className="absolute right-3 top-2 text-gray-600"
//               >
//                 {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             <ErrorMessage error={errors.confirmPassword} />
//           </div>

//           {/* Bar Council Number */}
//           {isAdvocate && (
//             <div>
//               <label className="block mb-1">
//                 Bar Council Number <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="barCouncilNumber"
//                 placeholder="Bar Council Number"
//                 value={formData.barCouncilNumber}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full ${
//                   errors.barCouncilNumber ? "border border-red-500" : ""
//                 }`}
//               />
//               <ErrorMessage error={errors.barCouncilNumber} />
//             </div>
//           )}

//           {/* DOB */}
//           <div>
//             <label className="block mb-1">
//               Date of Birth <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="date"
//               name="dob"
//               value={formData.dob}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.dob ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.dob} />
//           </div>

//           {/* Address 1 */}
//           <div>
//             <label className="block mb-1">
//               Address 1 <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="address1"
//               placeholder="Address 1"
//               value={formData.address1}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.address1 ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.address1} />
//           </div>

//           {/* Address 2 */}
//           <div>
//             <label className="block mb-1">Address 2</label>
//             <input
//               type="text"
//               name="address2"
//               placeholder="Address 2"
//               value={formData.address2}
//               onChange={handleChange}
//               className="p-2 bg-white rounded text-black w-full"
//             />
//           </div>

//           {/* City */}
//           <div>
//             <label className="block mb-1">
//               City <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="city"
//               placeholder="City"
//               value={formData.city}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.city ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.city} />
//           </div>

//           {/* State */}
//           <div>
//             <label className="block mb-1">
//               State <span className="text-red-500">*</span>
//             </label>
//             <select
//               name="state"
//               value={formData.state}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.state ? "border border-red-500" : ""
//               }`}
//             >
//               <option value="">Select State</option>
//               {indianStates.map((state) => (
//                 <option key={state} value={state}>
//                   {state}
//                 </option>
//               ))}
//             </select>
//             <ErrorMessage error={errors.state} />
//           </div>

//           {/* Pincode */}
//           <div>
//             <label className="block mb-1">
//               Pincode <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="pincode"
//               placeholder="Pincode"
//               value={formData.pincode}
//               onChange={handleChange}
//               maxLength="6"
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.pincode ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.pincode} />
//           </div>

//           {/* Referral */}
//           <div>
//             <label className="block mb-1">
//               Referral ID / Source <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="referredBy"
//               placeholder="Enter referral ID or source"
//               value={formData.referredBy}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.referredBy ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.referredBy} />
//           </div>
//         </div>

//         {/* Submit */}
//         <div className="flex justify-center mt-4">
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-white text-blue-800 px-8 py-2 rounded font-semibold hover:bg-gray-200 transition duration-150"
//           >
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </div>

//         {apiMessage && (
//           <p className="text-center mt-4 text-yellow-300">{apiMessage}</p>
//         )}

//         <div className="text-center text-[16px] mt-3">
//           <p>
//             Already have an account?{" "}
//             <Link
//               to="/"
//               className="text-yellow-300 font-semibold hover:underline"
//             >
//               Login
//             </Link>
//           </p>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Register;



// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { FaEye, FaEyeSlash } from "react-icons/fa";

// const Register = () => {
//   const initialFormData = {
//     userType: "User",
//     name: "",
//     email: "",
//     mobile: "",
//     password: "",
//     confirmPassword: "",
//     barCouncilNumber: "",
//     dob: "",
//     address1: "",
//     address2: "",
//     city: "",
//     state: "",
//     pincode: "",
//     referredBy: "",
//   };

//   const [formData, setFormData] = useState(initialFormData);
//   const [errors, setErrors] = useState({});
//   const [loading, setLoading] = useState(false);
//   const [apiMessage, setApiMessage] = useState("");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const navigate = useNavigate();

//   const mobileRegex = /^[0-9]{10}$/;
//   const pincodeRegex = /^[0-9]{6}$/;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   const isAdvocate = formData.userType === "Advocate";

//   const validateForm = () => {
//     let newErrors = {};
//     let isValid = true;

//     const requiredFields = [
//       "name",
//       "mobile",
//       "password",
//       "confirmPassword",
//       "address1",
//       "city",
//       "pincode",
//       "referredBy",
//       "email",
//       "dob",
//     ];

//     requiredFields.forEach((field) => {
//       if (!formData[field]) {
//         newErrors[field] = "This field is required.";
//         isValid = false;
//       }
//     });

//     if (formData.name && formData.name.length < 3) {
//       newErrors.name = "Minimum 3 characters required.";
//       isValid = false;
//     }

//     if (formData.mobile && !mobileRegex.test(formData.mobile)) {
//       newErrors.mobile = "Mobile must be exactly 10 digits.";
//       isValid = false;
//     }

//     if (formData.pincode && !pincodeRegex.test(formData.pincode)) {
//       newErrors.pincode = "Pincode must be exactly 6 digits.";
//       isValid = false;
//     }

//     if (formData.email && !emailRegex.test(formData.email)) {
//       newErrors.email = "Please enter a valid email address.";
//       isValid = false;
//     }

//     if (formData.password !== formData.confirmPassword) {
//       newErrors.confirmPassword = "Passwords do not match.";
//       isValid = false;
//     }

//     if (!formData.state) {
//       newErrors.state = "Please select a state.";
//       isValid = false;
//     }

//     setErrors(newErrors);
//     return isValid;
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     if (name === "userType") {
//       setFormData((prev) => ({
//         ...prev,
//         [name]: value,
//         barCouncilNumber: value !== "Advocate" ? "" : prev.barCouncilNumber,
//       }));
//       if (value !== "Advocate") {
//         setErrors((prev) => {
//           const { barCouncilNumber, ...rest } = prev;
//           return rest;
//         });
//       }
//     } else if (name === "mobile" || name === "pincode") {
//       if (/^\d*$/.test(value) || value === "") {
//         setFormData({ ...formData, [name]: value });
//       }
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }

//     setErrors((prev) => ({ ...prev, [name]: null }));
//   };

//   const getUserTypeId = () => {
//     switch (formData.userType) {
//       case "User":
//         return 1;
//       case "Advocate":
//         return 2;
//       case "Associate":
//         return 3;
//       default:
//         return 1;
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     const payload = {
//       user_type: getUserTypeId(),
//       name: formData.name,
//       mobile_number: formData.mobile,
//       email: formData.email,
//       password: formData.password,
//       profession: isAdvocate ? "Lawyer" : "User",
//       address1: formData.address1,
//       address2: formData.address2,
//       state: formData.state,
//       city: formData.city,
//       pincode: formData.pincode,
//       referred_by: formData.referredBy,
//     };

//     try {
//       setLoading(true);
//       setApiMessage("");

//       const response = await fetch(
//         "https://lawoctor.vercel.app/new_registration",
//         {
//           method: "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         }
//       );

//       const data = await response.json();
//       setLoading(false);

//       if (response.ok) {
//         setApiMessage("Registration Successful ✅");
//         alert("Registration Successful ✅");
//         setFormData(initialFormData); // 🔹 clear all fields
//         navigate("/");
//       } else {
//         const msg = data.message?.toLowerCase() || "";
//         if (msg.includes("mobile") || msg.includes("already")) {
//           const alertMsg = "This mobile number or email is already registered ❌";
//           setApiMessage(alertMsg);
//           alert(alertMsg);
//           setFormData(initialFormData); // 🔹 clear all fields
//         } else {
//           const alertMsg = data.message || "Registration failed ❌";
//           setApiMessage(alertMsg);
//           alert(alertMsg);
//           setFormData(initialFormData); // 🔹 clear all fields
//         }
//       }
//     } catch (error) {
//       setLoading(false);
//       console.error("Error:", error);
//       const alertMsg = "Server error. Please try again later ❌";
//       setApiMessage(alertMsg);
//       alert(alertMsg);
//       setFormData(initialFormData); // 🔹 clear all fields
//     }
//   };

//   const ErrorMessage = ({ error }) =>
//     error ? <div className="text-red-400 text-sm mt-1">{error}</div> : null;

//   const indianStates = [
//     "Andhra Pradesh",
//     "Arunachal Pradesh",
//     "Assam",
//     "Bihar",
//     "Chhattisgarh",
//     "Delhi",
//     "Goa",
//     "Gujarat",
//     "Haryana",
//     "Himachal Pradesh",
//     "Jharkhand",
//     "Karnataka",
//     "Kerala",
//     "Madhya Pradesh",
//     "Maharashtra",
//     "Manipur",
//     "Meghalaya",
//     "Mizoram",
//     "Nagaland",
//     "Odisha",
//     "Punjab",
//     "Rajasthan",
//     "Sikkim",
//     "Tamil Nadu",
//     "Telangana",
//     "Tripura",
//     "Uttar Pradesh",
//     "Uttarakhand",
//     "West Bengal",
//   ];

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-[#174C98]">
//       <form
//         onSubmit={handleSubmit}
//         className="text-white p-8 w-full max-w-4xl rounded-lg shadow-lg"
//       >
//         <div className="text-2xl font-semibold text-center mb-4">
//           Registration Form
//         </div>

//         {/* User Type */}
//         <div>
//           <label className="block mb-1">Select Type</label>
//           <select
//             name="userType"
//             value={formData.userType}
//             onChange={handleChange}
//             className="p-2 bg-white rounded text-black w-64"
//           >
//             <option value="User">Client</option>
//             <option value="Associate">Associate</option>
//             <option value="Advocate">Advocate</option>
//           </select>
//         </div>

//         {/* Inputs Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
//           {/* Name */}
//           <div>
//             <label className="block mb-1">
//               Name <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="name"
//               placeholder="Full Name"
//               value={formData.name}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.name ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.name} />
//           </div>

//           {/* Mobile */}
//           <div>
//             <label className="block mb-1">
//               Mobile (+91) <span className="text-red-500">*</span>
//             </label>
//             <div className="flex items-center">
//               <span className="bg-gray-200 text-black px-2 py-2 rounded-l">
//                 +91
//               </span>
//               <input
//                 type="text"
//                 name="mobile"
//                 placeholder="10-digit number"
//                 value={formData.mobile}
//                 onChange={handleChange}
//                 maxLength="10"
//                 className={`p-2 bg-white rounded-r text-black w-full ${
//                   errors.mobile ? "border border-red-500" : ""
//                 }`}
//               />
//             </div>
//             <ErrorMessage error={errors.mobile} />
//           </div>

//           {/* Email */}
//           <div>
//             <label className="block mb-1">
//               Email <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="email"
//               name="email"
//               placeholder="Email ID"
//               value={formData.email}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.email ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.email} />
//           </div>

//           {/* Password */}
//           <div>
//             <label className="block mb-1">
//               Password <span className="text-red-500">*</span>
//             </label>
//             <div className="relative">
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 placeholder="Password"
//                 value={formData.password}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full ${
//                   errors.password ? "border border-red-500" : ""
//                 }`}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowPassword(!showPassword)}
//                 className="absolute right-3 top-2 text-gray-600"
//               >
//                 {showPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             <ErrorMessage error={errors.password} />
//           </div>

//           {/* Confirm Password */}
//           <div>
//             <label className="block mb-1">
//               Confirm Password <span className="text-red-500">*</span>
//             </label>
//             <div className="relative">
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 name="confirmPassword"
//                 placeholder="Confirm Password"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full ${
//                   errors.confirmPassword ? "border border-red-500" : ""
//                 }`}
//               />
//               <button
//                 type="button"
//                 onClick={() =>
//                   setShowConfirmPassword(!showConfirmPassword)
//                 }
//                 className="absolute right-3 top-2 text-gray-600"
//               >
//                 {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
//               </button>
//             </div>
//             <ErrorMessage error={errors.confirmPassword} />
//           </div>

//           {/* Bar Council Number */}
//           {isAdvocate && (
//             <div>
//               <label className="block mb-1">
//                 Bar Council Number <span className="text-red-500">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="barCouncilNumber"
//                 placeholder="Bar Council Number"
//                 value={formData.barCouncilNumber}
//                 onChange={handleChange}
//                 className={`p-2 bg-white rounded text-black w-full ${
//                   errors.barCouncilNumber ? "border border-red-500" : ""
//                 }`}
//               />
//               <ErrorMessage error={errors.barCouncilNumber} />
//             </div>
//           )}

//           {/* DOB */}
//           <div>
//             <label className="block mb-1">
//               Date of Birth <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="date"
//               name="dob"
//               value={formData.dob}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.dob ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.dob} />
//           </div>

//           {/* Address 1 */}
//           <div>
//             <label className="block mb-1">
//               Address 1 <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="address1"
//               placeholder="Address 1"
//               value={formData.address1}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.address1 ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.address1} />
//           </div>

//           {/* Address 2 */}
//           <div>
//             <label className="block mb-1">Address 2</label>
//             <input
//               type="text"
//               name="address2"
//               placeholder="Address 2"
//               value={formData.address2}
//               onChange={handleChange}
//               className="p-2 bg-white rounded text-black w-full"
//             />
//           </div>

//           {/* City */}
//           <div>
//             <label className="block mb-1">
//               City <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="city"
//               placeholder="City"
//               value={formData.city}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.city ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.city} />
//           </div>

//           {/* State */}
//           <div>
//             <label className="block mb-1">
//               State <span className="text-red-500">*</span>
//             </label>
//             <select
//               name="state"
//               value={formData.state}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.state ? "border border-red-500" : ""
//               }`}
//             >
//               <option value="">Select State</option>
//               {indianStates.map((state) => (
//                 <option key={state} value={state}>
//                   {state}
//                 </option>
//               ))}
//             </select>
//             <ErrorMessage error={errors.state} />
//           </div>

//           {/* Pincode */}
//           <div>
//             <label className="block mb-1">
//               Pincode <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="pincode"
//               placeholder="Pincode"
//               value={formData.pincode}
//               onChange={handleChange}
//               maxLength="6"
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.pincode ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.pincode} />
//           </div>

//           {/* Referral */}
//           <div>
//             <label className="block mb-1">
//               Referral ID / Source <span className="text-red-500">*</span>
//             </label>
//             <input
//               type="text"
//               name="referredBy"
//               placeholder="Enter referral ID or source"
//               value={formData.referredBy}
//               onChange={handleChange}
//               className={`p-2 bg-white rounded text-black w-full ${
//                 errors.referredBy ? "border border-red-500" : ""
//               }`}
//             />
//             <ErrorMessage error={errors.referredBy} />
//           </div>
//         </div>

//         {/* Submit */}
//         <div className="flex justify-center mt-4">
//           <button
//             type="submit"
//             disabled={loading}
//             className="bg-white text-blue-800 px-8 py-2 rounded font-semibold hover:bg-gray-200 transition duration-150"
//           >
//             {loading ? "Registering..." : "Register"}
//           </button>
//         </div>

//         {apiMessage && (
//           <p className="text-center mt-4 text-yellow-300">{apiMessage}</p>
//         )}

//         <div className="text-center text-[16px] mt-3">
//           <p>
//             Already have an account?{" "}
//             <Link
//               to="/"
//               className="text-yellow-300 font-semibold hover:underline"
//             >
//               Login
//             </Link>
//           </p>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default Register;

import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const Register = () => {
  const [formData, setFormData] = useState({
    userType: "User",
    name: "",
    email: "",
    mobile: "",
    password: "",
    confirmPassword: "",
    barCouncilNumber: "",
    // dob: "",
    profession: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    pincode: "",
    referredBy: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [apiMessage, setApiMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const mobileRegex = /^[0-9]{10}$/;
  const pincodeRegex = /^[0-9]{6}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isAdvocate = formData.userType === "Advocate";

  // Reset form on component mount to avoid autofill
  useEffect(() => {
    setFormData({
      userType: "User",
      name: "",
      email: "",
      mobile: "",
      password: "",
      confirmPassword: "",
      barCouncilNumber: "",
      // dob: "",
      profession: "",
      address1: "",
      address2: "",
      city: "",
      state: "",
      pincode: "",
      referredBy: "",
    });
    setErrors({});
    setApiMessage("");
  }, []);

  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    const requiredFields = [
      "name",
      "mobile",
      "password",
      "confirmPassword",
      "address1",
      "city",
      "pincode",
      // "referredBy",
      "email",
      // "dob",
    ];

    requiredFields.forEach((field) => {
      if (!formData[field]) {
        newErrors[field] = "This field is required.";
        isValid = false;
      }
    });

    if (formData.name && formData.name.length < 3) {
      newErrors.name = "Minimum 3 characters required.";
      isValid = false;
    }

    if (formData.mobile && !mobileRegex.test(formData.mobile)) {
      newErrors.mobile = "Mobile must be exactly 10 digits.";
      isValid = false;
    }

    if (formData.pincode && !pincodeRegex.test(formData.pincode)) {
      newErrors.pincode = "Pincode must be exactly 6 digits.";
      isValid = false;
    }

    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
      isValid = false;
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
      isValid = false;
    }

    if (!formData.state) {
      newErrors.state = "Please select a state.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "userType") {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
        barCouncilNumber: value !== "Advocate" ? "" : prev.barCouncilNumber,
      }));
      if (value !== "Advocate") {
        setErrors((prev) => {
          const { barCouncilNumber, ...rest } = prev;
          return rest;
        });
      }
    } else if (name === "mobile" || name === "pincode") {
      if (/^\d*$/.test(value) || value === "") {
        setFormData({ ...formData, [name]: value });
      }
    } else {
      setFormData({ ...formData, [name]: value });
    }

    setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const getUserTypeId = () => {
    switch (formData.userType) {
      case "User":
        return 1;
      case "Advocate":
        return 2;
      case "Associate":
        return 3;
      default:
        return 1;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      user_type: getUserTypeId(),
      name: formData.name,
      mobile_number: formData.mobile,
      email: formData.email,
      password: formData.password,
      // profession: isAdvocate ? "Lawyer" : "User",
      profession: formData.profession,
      address1: formData.address1,
      address2: formData.address2,
      state: formData.state,
      city: formData.city,
      pincode: formData.pincode,
      referred_by: formData.referredBy,
    };

    try {
      setLoading(true);
      setApiMessage("");

      const response = await fetch(
        "https://lawoctor.vercel.app/new_registration",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json();
      setLoading(false);

      if (response.ok) {
        setApiMessage("Registration Successful ✅");
        alert("Registration Successful ✅");
        navigate("/");
      } else {
        const msg = data.message?.toLowerCase() || "";
        if (msg.includes("mobile") || msg.includes("already") || msg.includes("email")) {
          const alertMsg = "This mobile number or email is already registered ❌";
          setApiMessage(alertMsg);
          alert(alertMsg);
        } else {
          const alertMsg = data.message || "Mobile number already exists ❌";
          setApiMessage(alertMsg);
          alert(alertMsg);
        }
      }
    } catch (error) {
      setLoading(false);
      console.error("Error:", error);
      const alertMsg = "Server error. Please try again later ❌";
      setApiMessage(alertMsg);
      alert(alertMsg);
    }
  };

  const ErrorMessage = ({ error }) =>
    error ? <div className="text-red-400 text-sm mt-1">{error}</div> : null;

  const indianStates = [
    "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh",
    "Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jharkhand",
    "Karnataka","Kerala","Madhya Pradesh","Maharashtra","Manipur","Meghalaya",
    "Mizoram","Nagaland","Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu",
    "Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#174C98]">
      <form
        onSubmit={handleSubmit}
        className="text-white p-8 w-full max-w-4xl rounded-lg"
        autoComplete="off"
      >
        <div className="text-2xl font-semibold text-center mb-4">
          Registration Form
        </div>

        <div>
          <label className="block mb-1">Select Type</label>
          <select
            name="userType"
            value={formData.userType}
            onChange={handleChange}
            className="p-2 bg-white rounded text-black w-64"
          >
            <option value="User">Client</option>
            <option value="Associate">Associate</option>
            <option value="Advocate">Advocate</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {/* Name */}
          <div>
            <label className="block mb-1">
              Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              autoComplete="off"
              className={`p-2 bg-white rounded text-black w-full ${
                errors.name ? "border border-red-500" : ""
              }`}
            />
            <ErrorMessage error={errors.name} />
          </div>

          {/* Mobile */}
          <div>
            <label className="block mb-1">
              Mobile (+91) <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center">
              <span className="bg-gray-200 text-black px-2 py-2 rounded-l">
                +91
              </span>
              <input
                type="text"
                name="mobile"
                placeholder="10-digit number"
                value={formData.mobile}
                onChange={handleChange}
                maxLength="10"
                autoComplete="off"
                className={`p-2 bg-white rounded-r text-black w-full ${
                  errors.mobile ? "border border-red-500" : ""
                }`}
              />
            </div>
            <ErrorMessage error={errors.mobile} />
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Email ID"
              value={formData.email}
              onChange={handleChange}
              autoComplete="off"
              className={`p-2 bg-white rounded text-black w-full ${
                errors.email ? "border border-red-500" : ""
              }`}
            />
            <ErrorMessage error={errors.email} />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                autoComplete="new-password"
                className={`p-2 bg-white rounded text-black w-full ${
                  errors.password ? "border border-red-500" : ""
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2 text-gray-600"
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <ErrorMessage error={errors.password} />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-1">
              Confirm Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                autoComplete="new-password"
                className={`p-2 bg-white rounded text-black w-full ${
                  errors.confirmPassword ? "border border-red-500" : ""
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-2 text-gray-600"
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <ErrorMessage error={errors.confirmPassword} />
          </div>

          {/* Bar Council Number */}
          {isAdvocate && (
            <div>
              <label className="block mb-1">
                Bar Council Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="barCouncilNumber"
                placeholder="Bar Council Number"
                value={formData.barCouncilNumber}
                onChange={handleChange}
                autoComplete="off"
                className={`p-2 bg-white rounded text-black w-full ${
                  errors.barCouncilNumber ? "border border-red-500" : ""
                }`}
              />
              <ErrorMessage error={errors.barCouncilNumber} />
            </div>
          )}

          {/* DOB */}
          {/* <div>
            <label className="block mb-1">
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              autoComplete="off"
              className={`p-2 bg-white rounded text-black w-full ${
                errors.dob ? "border border-red-500" : ""
              }`}
            />
            <ErrorMessage error={errors.dob} />
          </div> */}

          {/* Profession */}
          <div>
            <label className="block mb-1">
              Profession 
              {/* <span className="text-red-500">*</span> */}
            </label>
            <input
              type="text"
              name="profession"
              placeholder="Profession"
              value={formData.profession}
              onChange={handleChange}
              autoComplete="off"
              className={`p-2 bg-white rounded text-black w-full ${
                errors.profession ? "border border-red-500" : ""
              }`}
            />
            <ErrorMessage error={errors.profession} />
          </div>

          {/* Address 1 */}
          <div>
            <label className="block mb-1">
              Address 1 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="address1"
              placeholder="Address 1"
              value={formData.address1}
              onChange={handleChange}
              autoComplete="off"
              className={`p-2 bg-white rounded text-black w-full ${
                errors.address1 ? "border border-red-500" : ""
              }`}
            />
            <ErrorMessage error={errors.address1} />
          </div>

          {/* Address 2 */}
          <div>
            <label className="block mb-1">Address 2</label>
            <input
              type="text"
              name="address2"
              placeholder="Address 2"
              value={formData.address2}
              onChange={handleChange}
              autoComplete="off"
              className="p-2 bg-white rounded text-black w-full"
            />
          </div>

          {/* City */}
          <div>
            <label className="block mb-1">
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="city"
              placeholder="City"
              value={formData.city}
              onChange={handleChange}
              autoComplete="off"
              className={`p-2 bg-white rounded text-black w-full ${
                errors.city ? "border border-red-500" : ""
              }`}
            />
            <ErrorMessage error={errors.city} />
          </div>

          {/* State */}
          <div>
            <label className="block mb-1">
              State <span className="text-red-500">*</span>
            </label>
            <select
              name="state"
              value={formData.state}
              onChange={handleChange}
              className={`p-2 bg-white rounded text-black w-full ${
                errors.state ? "border border-red-500" : ""
              }`}
            >
              <option value="">Select State</option>
              {indianStates.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
            <ErrorMessage error={errors.state} />
          </div>

          {/* Pincode */}
          <div>
            <label className="block mb-1">
              Pincode <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="pincode"
              placeholder="Pincode"
              value={formData.pincode}
              onChange={handleChange}
              maxLength="6"
              autoComplete="off"
              className={`p-2 bg-white rounded text-black w-full ${
                errors.pincode ? "border border-red-500" : ""
              }`}
            />
            <ErrorMessage error={errors.pincode} />
          </div>

          {/* Referral */}
          <div>
            <label className="block mb-1">
              Referral ID / Source 
              {/* <span className="text-red-500">*</span> */}
            </label>
            <input
              type="text"
              name="referredBy"
              placeholder="Enter referral ID or source"
              value={formData.referredBy}
              onChange={handleChange}
              autoComplete="off"
              className={`p-2 bg-white rounded text-black w-full ${
                errors.referredBy ? "border border-red-500" : ""
              }`}
            />
            <ErrorMessage error={errors.referredBy} />
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-center mt-4">
          <button
            type="submit"
            disabled={loading}
            className="bg-white text-blue-800 px-8 py-2 rounded font-semibold hover:bg-gray-200 transition duration-150"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </div>

        {apiMessage && (
          <p className="text-center mt-4 text-yellow-300">{apiMessage}</p>
        )}

        <div className="text-center text-[16px] mt-3">
          <p>
            Already have an account?{" "}
            <Link
              to="/"
              className="text-yellow-300 font-semibold hover:underline"
            >
              Login
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Register;

