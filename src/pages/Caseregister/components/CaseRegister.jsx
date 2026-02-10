// import React, { useState, useEffect } from 'react';

// const CaseRegister = () => {

 
//     const inputStyle = (hasError) => `w-full p-3 text-gray-900 bg-gray-50 rounded-lg border focus:ring-[#FF9900] focus:border-[#FF9900] ${hasError ? 'border-red-500' : 'border-gray-300'}`;
//     const buttonPrimary = "bg-[#FF9900] hover:bg-[#E68A00] text-white font-semibold px-6 py-2 rounded-lg transition duration-200 shadow-md";
//     const errorTextStyle = "text-red-400 text-xs mt-1";
    
//     const [formData, setFormData] = useState({
//         category: "Family",
//         subCategory: "FCOP",
//         clientId: "",
//         caseId: "",
//         clientName: "",
//         mobile: "",
//         altMobile: "",
//         state: "",
//         district: "",
//         town: "",
//         email: "",
//         permanentAddress: "",
//         presentAddress: "",
//         sameAddress: false,
//         status: "New", 

//         courtFileNumber: "",
//         supportingDocumentsType: "",
//         previouslyHandledLawyer: "",
//         advocateName: "Self", 
//         caseSubject: "",
//         opponentDetails: "",
//         description: "",
//         otherDescription: "",
//         supportingDocs: "", 
//         remarks: "",
//         action: "Immediate",
//     });

    
//     const [validationErrors, setValidationErrors] = useState({});

//     const isExistingClient = formData.status === 'Existing';

//     const presentAddressClass = formData.sameAddress 
//         ? inputStyle(validationErrors.presentAddress) + " bg-gray-200 cursor-not-allowed" 
//         : inputStyle(validationErrors.presentAddress);

//     const handleChange = (e) => {
//         const { name, value, type, checked } = e.target;
//         setFormData((prevData) => {
//             const newData = {
//                 ...prevData,
//                 [name]: type === "checkbox" ? checked : value,
//             };

//             if (name === "sameAddress" && checked) {
//                 newData.presentAddress = newData.permanentAddress;
//             } else if (name === "permanentAddress" && newData.sameAddress) {
//                 newData.presentAddress = value;
//             }
//             return newData;
//         });

//         if (validationErrors[name]) {
//             setValidationErrors(prevErrors => {
//                 const newErrors = { ...prevErrors };
//                 delete newErrors[name];
//                 return newErrors;
//             });
//         }
//     };
    

//     useEffect(() => {
//         if (formData.sameAddress) {
//             setFormData(prevData => ({
//                 ...prevData,
//                 presentAddress: prevData.permanentAddress
//             }));
//         }
//     }, [formData.permanentAddress, formData.sameAddress]);


//     const validateForm = () => {
//         let errors = {};
//         let isValid = true;
//         const requiredFields = [
//             "category", "subCategory", "clientId", "caseId", "clientName", 
//             "mobile", "state", "district", "town", "email", 
//             "permanentAddress", "presentAddress", "caseSubject", 
//             "opponentDetails", "description", "otherDescription", "remarks", "action"
//         ];
        
//         if (isExistingClient) {
//             requiredFields.push("courtFileNumber", "supportingDocumentsType", "previouslyHandledLawyer");
//         }

//         requiredFields.forEach(field => {
//             if (field === "presentAddress" && formData.sameAddress) return;
//             if (!formData[field] || (typeof formData[field] === 'string' && formData[field].trim() === "")) {
//                 errors[field] = "This field is required.";
//                 isValid = false;
//             }
//         });
        
//         const minLength = 10; 
        
//         if (formData.description.length < minLength) {
//             errors.description = `Description must be at least ${minLength} characters.`;
//             isValid = false;
//         }

//         if (formData.otherDescription.length < minLength) {
//             errors.otherDescription = `Other Description must be at least ${minLength} characters.`;
//             isValid = false;
//         }
        
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (formData.email && !emailRegex.test(formData.email)) {
//             errors.email = "Invalid email format.";
//             isValid = false;
//         }

//         setValidationErrors(errors);
//         return isValid;
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
        
//         if (validateForm()) {
//             console.log("Submitting Final Form Data:", formData);
//             alert("Form submitted successfully! Check console for data.");
        
//         } else {
//             console.log("Form has validation errors:", validationErrors);
//             window.scrollTo({ top: 0, behavior: 'smooth' }); 
//             alert("Please correct the errors in the form before submitting.");
//         }
//     };

//     return (
//         <div className="w-full  font-inter">
//             <div className={`py-12 px-4 sm:px-6 rounded bg-[#174C98] text-white`}>
//                 <div className=" mx-auto    rounded-xl ">
                    
                  

//                     <form onSubmit={handleSubmit} className="space-y-8">
                        
//                         <div className="border-b border-gray-600 pb-6">
                        

// <div className="flex items-center justify-between mb-8">
//   {/* Centered Title */}
//   <div className="flex-1 ml-20 text-center text-xl font-bold text-white">
//     CLIENT DETAILS
//   </div>

//   {/* Right-Side Radio Buttons */}
//   <div className="flex gap-2 text-sm font-medium">
//     {["New", "Existing"].map((opt) => (
//       <label
//         key={opt}
//         className="flex items-center gap-2 cursor-pointer text-white"
//       >
//         <input
//           type="radio"
//           name="status"
//           value={opt}
//           checked={formData.status === opt}
//           onChange={handleChange}
//           className="form-radio h-5 w-5 text-[#FF9900] border-gray-400 focus:ring-[#FF9900]"
//         />
//         {opt} Client
//       </label>
//     ))}
//   </div>
// </div>



// <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
  
//   <div className="">
//     <label className="block mb-1 text-sm font-medium">Category *</label>
//     <select
//       name="category"
//       value={formData.category}
//       onChange={handleChange}
//       className={inputStyle(validationErrors.category)}
//     >
//       <option>Civil</option>
//       <option>Criminal</option>
//       <option>Family</option>
//     </select>
//     {validationErrors.category && (
//       <p className={errorTextStyle}>{validationErrors.category}</p>
//     )}
//   </div>

//   <div className="col-span-1">
//     <label className="block mb-1 text-sm font-medium">Sub Category *</label>
//     <select
//       name="subCategory"
//       value={formData.subCategory}
//       onChange={handleChange}
//       className={inputStyle(validationErrors.subCategory)}
//     >
//       <option>FCOP</option>
//       <option>DVC</option>
//       <option>490 A</option>
//       <option>Child custody</option>
//     </select>
//     {validationErrors.subCategory && (
//       <p className={errorTextStyle}>{validationErrors.subCategory}</p>
//     )}
//   </div>
// </div>




//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                
                            

//                                 <div>
//                                     <label className="block mb-1 text-sm font-medium">Client ID *</label>
//                                     <input
//                                         type="text"
//                                         name="clientId"
//                                         value={formData.clientId}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.clientId)}
//                                     />
//                                     {validationErrors.clientId && <p className={errorTextStyle}>{validationErrors.clientId}</p>}
//                                 </div>

//                                 {isExistingClient && (
//                                     <div>
//                                         <label className="block mb-1 text-sm font-medium">Court File Number *</label>
//                                         <input
//                                             type="text"
//                                             name="courtFileNumber"
//                                             value={formData.courtFileNumber}
//                                             onChange={handleChange}
//                                             className={inputStyle(validationErrors.courtFileNumber)}
//                                         />
//                                         {validationErrors.courtFileNumber && <p className={errorTextStyle}>{validationErrors.courtFileNumber}</p>}
//                                     </div>
//                                 )}


//                                 <div>
//                                     <label className="block mb-1 text-sm font-medium">Case ID *</label>
//                                     <input
//                                         type="text"
//                                         name="caseId"
//                                         value={formData.caseId}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.caseId)}
//                                     />
//                                     {validationErrors.caseId && <p className={errorTextStyle}>{validationErrors.caseId}</p>}
//                                 </div>

//                                 <div>
//                                     <label className="block mb-1 text-sm font-medium">Client Name *</label>
//                                     <input
//                                         type="text"
//                                         name="clientName"
//                                         value={formData.clientName}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.clientName)}
//                                     />
//                                     {validationErrors.clientName && <p className={errorTextStyle}>{validationErrors.clientName}</p>}
//                                 </div>

//                                 <div>
//                                     <label className="block mb-1 text-sm font-medium">Mobile Number *</label>
//                                     <input
//                                         type="text"
//                                         name="mobile"
//                                         value={formData.mobile}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.mobile)}
//                                     />
//                                     {validationErrors.mobile && <p className={errorTextStyle}>{validationErrors.mobile}</p>}
//                                 </div>

                                
//                                 <div>
//                                     <label className="block mb-1 text-sm font-medium">Alternate Mobile Number</label>
//                                     <input
//                                         type="text"
//                                         name="altMobile"
//                                         value={formData.altMobile}
//                                         onChange={handleChange}
//                                         className={inputStyle(false)} // No validation on this optional field
//                                     />
//                                 </div>

                               
//                                 <div>
//                                     <label className="block mb-1 text-sm font-medium">Jurisdiction State *</label>
//                                     <input
//                                         type="text"
//                                         name="state"
//                                         value={formData.state}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.state)}
//                                     />
//                                     {validationErrors.state && <p className={errorTextStyle}>{validationErrors.state}</p>}
//                                 </div>

                                
//                                 <div>
//                                     <label className="block mb-1 text-sm font-medium">Jurisdiction District *</label>
//                                     <input
//                                         type="text"
//                                         name="district"
//                                         value={formData.district}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.district)}
//                                     /> 
//                                     {validationErrors.district && <p className={errorTextStyle}>{validationErrors.district}</p>}
//                                 </div>

                                
//                                 <div>
//                                     <label className="block mb-1 text-sm font-medium">Jurisdiction Town *</label>
//                                     <input
//                                         type="text"
//                                         name="town"
//                                         value={formData.town}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.town)}
//                                     />
//                                     {validationErrors.town && <p className={errorTextStyle}>{validationErrors.town}</p>}
//                                 </div>

                                
//                                 <div className="md:col-span-3 lg:col-span-1">
//                                     <label className="block mb-1 text-sm font-medium">Email ID *</label>
//                                     <input
//                                         type="email"
//                                         name="email"
//                                         value={formData.email}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.email)}
//                                     />
//                                     {validationErrors.email && <p className={errorTextStyle}>{validationErrors.email}</p>}
//                                 </div>

//                                 <div className="md:col-span-3">
//                                     <label className="block mb-1 text-sm font-medium">Permanent Address *</label>
//                                     <textarea
//                                         name="permanentAddress"
//                                         value={formData.permanentAddress}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.permanentAddress)}
//                                         rows="3"
//                                     />
//                                     {validationErrors.permanentAddress && <p className={errorTextStyle}>{validationErrors.permanentAddress}</p>}
//                                 </div>

                            
//                                 <div className="md:col-span-3 flex items-center gap-3">
//                                     <input
//                                         type="checkbox"
//                                         name="sameAddress"
//                                         checked={formData.sameAddress}
//                                         onChange={handleChange}
//                                         className="form-checkbox h-5 w-5 text-[#FF9900] rounded border-gray-400 focus:ring-[#FF9900]"
//                                     />
//                                     <span className="text-sm font-medium">Present Address same as Permanent Address</span>
//                                 </div>

                                
//                                 <div className="md:col-span-3">
//                                     <label className="block mb-1 text-sm font-medium">Present Address *</label>
//                                     <textarea
//                                         name="presentAddress"
//                                         value={formData.presentAddress}
//                                         onChange={handleChange}
//                                         disabled={formData.sameAddress}
//                                         className={presentAddressClass}
//                                         rows="3"
//                                     />
//                                     {validationErrors.presentAddress && <p className={errorTextStyle}>{validationErrors.presentAddress}</p>}
//                                 </div>
//                             </div>
//                         </div>

//                         {isExistingClient && (
//                             <div className="pt-6 border-b border-gray-600 pb-6">
//                                 <h2 className="text-2xl font-bold mb-6 text-center text-[#FF9900]">PREVIOUS LAWYER DETAILS</h2>
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    
//                                     <div>
//                                         <label className="block mb-1 text-sm font-medium">* Previously Handled lawyer Name</label>
//                                         <select
//                                             name="previouslyHandledLawyer"
//                                             value={formData.previouslyHandledLawyer}
//                                             onChange={handleChange}
//                                             className={inputStyle(validationErrors.previouslyHandledLawyer)}
//                                         >
//                                             <option value="">Select from dropdown</option>
//                                             <option value="adv1">Advocate Smith</option>
//                                             <option value="adv2">Advocate Jones</option>
//                                             <option value="other">Other/Not Listed</option>
//                                         </select>
//                                         {validationErrors.previouslyHandledLawyer && <p className={errorTextStyle}>{validationErrors.previouslyHandledLawyer}</p>}
//                                     </div>

//                                     <div>
//                                         <label className="block mb-1 text-sm font-medium">Type Advocate Name</label>
//                                         <input 
//                                             type="text" 
//                                             name="advocateName"
//                                             className={inputStyle(false)}
//                                             placeholder="Self" 
//                                             value={formData.advocateName} 
//                                             onChange={handleChange} 
//                                         />
//                                         <p className="text-xs mt-1 text-gray-400">If handled by yourself or current firm, use "Self".</p>
//                                     </div>
//                                 </div>
//                             </div>
//                         )}
                        
//                         <div className="pt-6 border-b border-gray-600 pb-6 grid grid-cols-1 md:grid-cols-3 gap-6">

//                             {isExistingClient && (
//                                 <div className="md:col-span-1">
//                                     <label className="block mb-1 text-sm font-medium">Supporting Documents Type *</label>
//                                     <select
//                                         name="supportingDocumentsType"
//                                         value={formData.supportingDocumentsType}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.supportingDocumentsType)}
//                                     >
//                                         <option value="">Select from dropdown</option>
//                                         <option value="self">Supporting documents self</option>
//                                         <option value="court">Court public related</option>
//                                     </select>
//                                     {validationErrors.supportingDocumentsType && <p className={errorTextStyle}>{validationErrors.supportingDocumentsType}</p>}
//                                 </div>
//                             )}

//                             <div className={`md:col-span-3 ${isExistingClient ? 'lg:col-span-2' : ''}`}>
//                                 <label className="block mb-1 text-sm font-medium">Supporting Documents * (Textarea acts as placeholder for document list)</label>
//                                 <textarea
//                                     name="supportingDocs"
//                                     value={formData.supportingDocs}
//                                     onChange={handleChange}
//                                     className={inputStyle(validationErrors.supportingDocs)}
//                                     rows="2"
//                                 />
//                                 {validationErrors.supportingDocs && <p className={errorTextStyle}>{validationErrors.supportingDocs}</p>}
//                                 <button
//                                     type="button"
//                                     className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-1 mt-2 rounded-lg transition duration-200"
//                                 >
//                                     Add Document Link
//                                 </button>
//                             </div>
//                         </div>


//                         <div className="pt-6">
//                             <h2 className="text-2xl font-bold mb-6 text-center text-[#FF9900]">
//                                 CASE DETAILS
//                             </h2>
//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                
                             
//                                 <div className="md:col-span-3">
//                                     <label className="block mb-1 text-sm font-medium">Case Subject *</label>
//                                     <input
//                                         type="text"
//                                         name="caseSubject"
//                                         value={formData.caseSubject}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.caseSubject)}
//                                     />
//                                     {validationErrors.caseSubject && <p className={errorTextStyle}>{validationErrors.caseSubject}</p>}
//                                 </div>

                                
//                                 <div className="md:col-span-3">
//                                     <label className="block mb-1 text-sm font-medium">Opponent Details *</label>
//                                     <textarea
//                                         name="opponentDetails"
//                                         value={formData.opponentDetails}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.opponentDetails)}
//                                         rows="3"
//                                     />
//                                     {validationErrors.opponentDetails && <p className={errorTextStyle}>{validationErrors.opponentDetails}</p>}
//                                 </div>

//                                 <div className="md:col-span-3">
//                                     <label className="block mb-1 text-sm font-medium">Case Description *</label>
//                                     <textarea
//                                         name="description"
//                                         value={formData.description}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.description)}
//                                         rows="4"
//                                     />
//                                     {validationErrors.description && <p className={errorTextStyle}>{validationErrors.description}</p>}
//                                 </div>
                                
//                                 <div className="md:col-span-3">
//                                     <label className="block mb-1 text-sm font-medium">Other Description *</label>
//                                     <textarea
//                                         name="otherDescription"
//                                         value={formData.otherDescription}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.otherDescription)}
//                                         rows="4"
//                                     />
//                                     {validationErrors.otherDescription && <p className={errorTextStyle}>{validationErrors.otherDescription}</p>}
//                                 </div>

//                                 <div className="md:col-span-3">
//                                     <label className="block mb-1 text-sm font-medium">Remarks *</label>
//                                     <textarea
//                                         name="remarks"
//                                         value={formData.remarks}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.remarks)}
//                                         rows="2"
//                                     />
//                                     {validationErrors.remarks && <p className={errorTextStyle}>{validationErrors.remarks}</p>}
//                                 </div>
                                
//                                 <div>
//                                     <label className="block mb-1 text-sm font-medium">Action *</label>
//                                     <select
//                                         name="action"
//                                         value={formData.action}
//                                         onChange={handleChange}
//                                         className={inputStyle(validationErrors.action)}
//                                     >
//                                         <option>Immediate</option>
//                                         <option>High Priority</option>
//                                         <option>Medium Priority</option>
//                                         <option>Low Priority</option>
//                                     </select>
//                                     {validationErrors.action && <p className={errorTextStyle}>{validationErrors.action}</p>}
//                                 </div>
                                
//                             </div>
//                         </div>


//                         {/* Submit Button Section */}
//                         <div className="pt-8 flex justify-center">
//                             <button
//                                 type="submit"
//                                 className={buttonPrimary}
//                             >
//                                 Register Case
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             </div>
            
//         </div>
//     );
// };
// export default CaseRegister;



// import React, { useState, useEffect } from 'react';

// const clientDetailsFields = [
//   { name: "clientId", label: "Client ID", type: "text", required: true, span: 1 },
//   { name: "courtFileNumber", label: "Court File Number", type: "text", required: true, showIf: (data) => data.status === 'Existing', span: 1 },
//   { name: "caseId", label: "Case ID", type: "text", required: true, span: 1 },
//   { name: "clientName", label: "Client Name", type: "text", required: true, span: 1 },
//   { name: "mobile", label: "Mobile Number", type: "text", required: true, span: 1 },
//   { name: "altMobile", label: "Alternate Mobile Number", type: "text", required: false, span: 1 },
//   { name: "state", label: "Jurisdiction State", type: "text", required: true, span: 1 },
//   { name: "district", label: "Jurisdiction District", type: "text", required: true, span: 1 },
//   { name: "town", label: "Jurisdiction Town", type: "text", required: true, span: 1 },
//   { name: "email", label: "Email ID", type: "email", required: true, span: 1, validation: { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email format." } },
//   { name: "permanentAddress", label: "Permanent Address", type: "textarea", required: true, span: 3, rows: 3 },
// ];

// const caseDetailsFields = [
//     { name: "caseSubject", label: "Case Subject", type: "text", required: true, span: 3 },
//     { name: "opponentDetails", label: "Opponent Details", type: "textarea", required: true, span: 3, rows: 3 },
//     { name: "description", label: "Case Description", type: "textarea", required: true, span: 3, rows: 4, validation: { minLength: 10, message: "Description must be at least 10 characters." } },
//     { name: "otherDescription", label: "Other Description", type: "textarea", required: true, span: 3, rows: 4, validation: { minLength: 10, message: "Other Description must be at least 10 characters." } },
//     { name: "remarks", label: "Remarks", type: "textarea", required: true, span: 3, rows: 2 },
//     { name: "action", label: "Action", type: "select", required: true, options: ["Immediate", "High Priority", "Medium Priority", "Low Priority"], span: 1 },
// ];

// const initialFormData = {
//     category: "Family",
//     subCategory: "FCOP",
//     clientId: "",
//     caseId: "",
//     clientName: "",
//     mobile: "",
//     altMobile: "",
//     state: "",
//     district: "",
//     town: "",
//     email: "",
//     permanentAddress: "",
//     presentAddress: "",
//     sameAddress: false,
//     status: "New", 
//     courtFileNumber: "",
//     supportingDocumentsType: "",
//     previouslyHandledLawyer: "",
//     advocateName: "Self", 
//     caseSubject: "",
//     opponentDetails: "",
//     description: "",
//     otherDescription: "",
//     supportingDocs: "", 
//     remarks: "",
//     action: "Immediate",
// };

// // --- Form Component ---

// const CaseRegister = () => {
//     // Style utility functions
//     const inputStyle = (hasError) => `w-full p-3 text-gray-900 bg-gray-50 rounded-lg border focus:ring-[#FF9900] focus:border-[#FF9900] ${hasError ? 'border-red-500' : 'border-gray-300'}`;
//     const buttonPrimary = "bg-[#FF9900] hover:bg-[#E68A00] text-white font-semibold px-6 py-2 rounded-lg transition duration-200 shadow-md";
//     const errorTextStyle = "text-red-400 text-xs mt-1";

//     const [formData, setFormData] = useState(initialFormData);
//     const [validationErrors, setValidationErrors] = useState({});

//     const isExistingClient = formData.status === 'Existing';

//     // Effect for address synchronization
//     useEffect(() => {
//         if (formData.sameAddress) {
//             setFormData(prevData => ({
//                 ...prevData,
//                 presentAddress: prevData.permanentAddress
//             }));
//         }
//     }, [formData.permanentAddress, formData.sameAddress]);

//     const handleChange = (e) => {
//         const { name, value, type, checked } = e.target;
//         setFormData((prevData) => {
//             const newData = { ...prevData, [name]: type === "checkbox" ? checked : value };

//             if (name === "sameAddress" && checked) {
//                 newData.presentAddress = newData.permanentAddress;
//             } else if (name === "permanentAddress" && newData.sameAddress) {
//                 newData.presentAddress = value;
//             }
//             return newData;
//         });

//         if (validationErrors[name]) {
//             setValidationErrors(prevErrors => {
//                 const newErrors = { ...prevErrors };
//                 delete newErrors[name];
//                 return newErrors;
//             });
//         }
//     };
    
//     // Abstracted Validation Logic
//     const validateForm = () => {
//         let errors = {};
//         let isValid = true;
//         const allFields = [
//             ...clientDetailsFields, 
//             ...caseDetailsFields,
//             // Include explicitly defined fields not in the loops
//             { name: "category", required: true },
//             { name: "subCategory", required: true },
//             { name: "presentAddress", required: !formData.sameAddress },
//             { name: "previouslyHandledLawyer", required: isExistingClient },
//             { name: "supportingDocumentsType", required: isExistingClient },
//             { name: "supportingDocs", required: false }, // Keeping this one optional for now
//         ].filter(field => field.required);

//         allFields.forEach(field => {
//             const value = formData[field.name];
            
//             // Check for empty string, null, or undefined
//             if (!value || (typeof value === 'string' && value.trim() === "")) {
//                 errors[field.name] = "This field is required.";
//                 isValid = false;
//                 return;
//             }

//             // Custom validation (e.g., minLength, regex)
//             if (field.validation) {
//                 if (field.validation.minLength && value.length < field.validation.minLength) {
//                     errors[field.name] = field.validation.message;
//                     isValid = false;
//                 }
//                 if (field.validation.regex && !field.validation.regex.test(value)) {
//                     errors[field.name] = field.validation.message;
//                     isValid = false;
//                 }
//             }

//             // Specific mobile/altMobile number length check can be added here
//         });

//         setValidationErrors(errors);
//         return isValid;
//     };

//     const handleSubmit = (e) => {
//         e.preventDefault();
        
//         if (validateForm()) {
//             console.log("Submitting Final Form Data:", formData);
//             alert("Form submitted successfully! Check console for data.");
//         } else {
//             console.log("Form has validation errors:", validationErrors);
//             window.scrollTo({ top: 0, behavior: 'smooth' }); 
//             alert("Please correct the errors in the form before submitting.");
//         }
//     };
    
//     // --- Reusable Form Input Component (Local utility for low-code rendering) ---
//     const FormInput = ({ field }) => {
//         // Only render field if no showIf is present, or if it evaluates to true
//         if (field.showIf && !field.showIf(formData)) {
//             return null;
//         }

//         const hasError = validationErrors[field.name];
//         let className = inputStyle(hasError);
//         let disabled = false;
        
//         if (field.name === 'presentAddress' && formData.sameAddress) {
//             className += " bg-gray-200 cursor-not-allowed";
//             disabled = true;
//         }

//         const commonProps = {
//             name: field.name,
//             value: formData[field.name] || '',
//             onChange: handleChange,
//             className: className,
//             disabled: disabled,
//             rows: field.rows,
//         };

//         let inputElement;

//         switch (field.type) {
//             case 'select':
//                 inputElement = (
//                     <select {...commonProps}>
//                         {field.options.map(opt => (
//                             <option key={opt} value={opt}>{opt}</option>
//                         ))}
//                     </select>
//                 );
//                 break;
//             case 'textarea':
//                 inputElement = <textarea {...commonProps} />;
//                 break;
//             default: // text, email, etc.
//                 inputElement = <input type={field.type} {...commonProps} />;
//         }

//         return (
//             <div className={field.span ? `md:col-span-${field.span}` : ''}>
//                 <label className="block mb-1 text-sm font-medium">
//                     {field.label} {field.required && '*'}
//                 </label>
//                 {inputElement}
//                 {hasError && <p className={errorTextStyle}>{hasError}</p>}
//                 {field.note && <p className="text-xs mt-1 text-gray-400">{field.note}</p>}
//             </div>
//         );
//     };


//     // --- Render Logic ---
//     return (
//         <div className="w-full font-inter">
//             <div className={`py-12 px-4 sm:px-6 rounded bg-[#174C98] text-white`}>
//                 <div className="mx-auto rounded-xl">
//                     <form onSubmit={handleSubmit} className="space-y-8">
                        
//                         {/* Client Details Section */}
//                         <div className="border-b border-gray-600 pb-6">
//                             <div className="flex items-center justify-between mb-8">
//                                 {/* Centered Title */}
//                                 <div className="flex-1 ml-20 text-center text-xl font-bold text-white">
//                                     CLIENT DETAILS
//                                 </div>
//                                 {/* Right-Side Radio Buttons (Status) */}
//                                 <div className="flex gap-2 text-sm font-medium">
//                                     {["New", "Existing"].map((opt) => (
//                                         <label key={opt} className="flex items-center gap-2 cursor-pointer text-white">
//                                             <input
//                                                 type="radio"
//                                                 name="status"
//                                                 value={opt}
//                                                 checked={formData.status === opt}
//                                                 onChange={handleChange}
//                                                 className="form-radio h-5 w-5 text-[#FF9900] border-gray-400 focus:ring-[#FF9900]"
//                                             />
//                                             {opt} Client
//                                         </label>
//                                     ))}
//                                 </div>
//                             </div>
                            
//                             {/* Categories (Handled outside the main loop due to specific positioning/styling) */}
//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//                                 <FormInput field={{ name: "category", label: "Category", type: "select", required: true, options: ["Civil", "Criminal", "Family"], span: 1 }} />
//                                 <FormInput field={{ name: "subCategory", label: "Sub Category", type: "select", required: true, options: ["FCOP", "DVC", "490 A", "Child custody"], span: 1 }} />
//                                 {/* Empty space or other field */}
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                                 {/* Data-driven rendering of main client fields */}
//                                 {clientDetailsFields.map(field => (
//                                     <FormInput key={field.name} field={field} />
//                                 ))}

//                                 {/* Same Address Checkbox (Specific logic, kept outside loop) */}
//                                 <div className="md:col-span-3 flex items-center gap-3">
//                                     <input
//                                         type="checkbox"
//                                         name="sameAddress"
//                                         checked={formData.sameAddress}
//                                         onChange={handleChange}
//                                         className="form-checkbox h-5 w-5 text-[#FF9900] rounded border-gray-400 focus:ring-[#FF9900]"
//                                     />
//                                     <span className="text-sm font-medium">Present Address same as Permanent Address</span>
//                                 </div>

//                                 {/* Present Address (Specific logic for enabling/disabling) */}
//                                 <FormInput field={{ name: "presentAddress", label: "Present Address", type: "textarea", required: true, span: 3, rows: 3 }} />
//                             </div>
//                         </div>

//                         {/* Previous Lawyer Details Section (Conditional) */}
//                         {isExistingClient && (
//                             <div className="pt-6 border-b border-gray-600 pb-6">
//                                 <h2 className="text-2xl font-bold mb-6 text-center text-[#FF9900]">PREVIOUS LAWYER DETAILS</h2>
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                                     <FormInput field={{ 
//                                         name: "previouslyHandledLawyer", 
//                                         label: "* Previously Handled lawyer Name", 
//                                         type: "select", 
//                                         required: true, 
//                                         options: ["Select from dropdown", "adv1", "adv2", "other"], // Values need to match state options
//                                         span: 1 
//                                     }} />

//                                     <FormInput field={{ 
//                                         name: "advocateName", 
//                                         label: "Type Advocate Name", 
//                                         type: "text", 
//                                         required: false, 
//                                         placeholder: "Self", 
//                                         note: 'If handled by yourself or current firm, use "Self".',
//                                         span: 1 
//                                     }} />
//                                 </div>
//                             </div>
//                         )}
                        
//                         {/* Supporting Documents Section (Mix of data-driven and manual) */}
//                         <div className="pt-6 border-b border-gray-600 pb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//                             {isExistingClient && (
//                                 <FormInput field={{ 
//                                     name: "supportingDocumentsType", 
//                                     label: "Supporting Documents Type", 
//                                     type: "select", 
//                                     required: true, 
//                                     options: ["Select from dropdown", "self", "court"], 
//                                     span: 1 
//                                 }} />
//                             )}

//                             {/* Supporting Documents Textarea/Link Area - Keeping this manual for button logic */}
//                             <div className={`md:col-span-3 ${isExistingClient ? 'lg:col-span-2' : ''}`}>
//                                 <label className="block mb-1 text-sm font-medium">Supporting Documents * (Textarea acts as placeholder for document list)</label>
//                                 <textarea
//                                     name="supportingDocs"
//                                     value={formData.supportingDocs}
//                                     onChange={handleChange}
//                                     className={inputStyle(validationErrors.supportingDocs)}
//                                     rows="2"
//                                 />
//                                 {validationErrors.supportingDocs && <p className={errorTextStyle}>{validationErrors.supportingDocs}</p>}
//                                 <button
//                                     type="button"
//                                     className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-1 mt-2 rounded-lg transition duration-200"
//                                 >
//                                     Add Document Link
//                                 </button>
//                             </div>
//                         </div>


//                         {/* Case Details Section */}
//                         <div className="pt-6">
//                             <h2 className="text-2xl font-bold mb-6 text-center text-[#FF9900]">CASE DETAILS</h2>
//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                                 {/* Data-driven rendering of case detail fields */}
//                                 {caseDetailsFields.map(field => (
//                                     <FormInput key={field.name} field={field} />
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Submit Button Section */}
//                         <div className="pt-8 flex justify-center">
//                             <button type="submit" className={buttonPrimary}>
//                                 Register Case
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             </div>
//         </div>
//     );
// };
// export default CaseRegister;

// import React, { useState, useEffect } from 'react';

// // --- Field Definitions (Unchanged) ---
// const clientDetailsFields = [
//     { name: "clientId", label: "Client ID", type: "text", required: true, span: 1 },
//     { name: "courtFileNumber", label: "Court File Number", type: "text", required: true, showIf: (data) => data.status === 'Existing', span: 1 },
//     { name: "caseId", label: "Case ID", type: "text", required: true, span: 1 },
//     { name: "clientName", label: "Client Name", type: "text", required: true, span: 1 },
//     { name: "mobile", label: "Mobile Number", type: "text", required: true, span: 1 },
//     { name: "altMobile", label: "Alternate Mobile Number", type: "text", required: false, span: 1 },
//     { name: "state", label: "Jurisdiction State", type: "text", required: true, span: 1 },
//     { name: "district", label: "Jurisdiction District", type: "text", required: true, span: 1 },
//     { name: "town", label: "Jurisdiction Town", type: "text", required: true, span: 1 },
//     { name: "email", label: "Email ID", type: "email", required: true, span: 1, validation: { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email format." } },
//     { name: "permanentAddress", label: "Permanent Address", type: "textarea", required: true, span: 3, rows: 3 },
// ];

// const caseDetailsFields = [
//     { name: "caseSubject", label: "Case Subject", type: "text", required: true, span: 3 },
//     { name: "opponentDetails", label: "Opponent Details", type: "textarea", required: true, span: 3, rows: 3 },
//     { name: "description", label: "Case Description", type: "textarea", required: true, span: 3, rows: 4, validation: { minLength: 10, message: "Description must be at least 10 characters." } },
//     { name: "otherDescription", label: "Other Description", type: "textarea", required: true, span: 3, rows: 4, validation: { minLength: 10, message: "Other Description must be at least 10 characters." } },
//     { name: "remarks", label: "Remarks", type: "textarea", required: true, span: 3, rows: 2 },
//     { name: "action", label: "Action", type: "select", required: true, options: ["Immediate", "High Priority", "Medium Priority", "Low Priority"], span: 1 },
// ];

// const initialFormData = {
//     category: "Family",
//     subCategory: "FCOP",
//     clientId: "",
//     caseId: "",
//     clientName: "",
//     mobile: "",
//     altMobile: "",
//     state: "",
//     district: "",
//     town: "",
//     email: "",
//     permanentAddress: "",
//     presentAddress: "",
//     sameAddress: false,
//     status: "New", 
//     courtFileNumber: "",
//     supportingDocumentsType: "",
//     previouslyHandledLawyer: "",
//     advocateName: "Self", 
//     caseSubject: "",
//     opponentDetails: "",
//     description: "",
//     otherDescription: "",
//     supportingDocs: "", 
//     remarks: "",
//     action: "Immediate",
// };

// // --- API Endpoint ---
// const API_URL = "https://lawoctor.vercel.app/case_register";

// // --- Form Component ---

// const CaseRegister = () => {
//     // Style utility functions (Unchanged)
//     const inputStyle = (hasError) => `w-full p-3 text-gray-900 bg-gray-50 rounded-lg border focus:ring-[#FF9900] focus:border-[#FF9900] ${hasError ? 'border-red-500' : 'border-gray-300'}`;
//     const buttonPrimary = "bg-[#FF9900] hover:bg-[#E68A00] text-white font-semibold px-6 py-2 rounded-lg transition duration-200 shadow-md";
//     const errorTextStyle = "text-red-400 text-xs mt-1";

//     const [formData, setFormData] = useState(initialFormData);
//     const [validationErrors, setValidationErrors] = useState({});
//     const [isSubmitting, setIsSubmitting] = useState(false); // To prevent double submission
    
//     const isExistingClient = formData.status === 'Existing';

//     // Effect for address synchronization (Unchanged)
//     useEffect(() => {
//         if (formData.sameAddress) {
//             setFormData(prevData => ({
//                 ...prevData,
//                 presentAddress: prevData.permanentAddress
//             }));
//         }
//     }, [formData.permanentAddress, formData.sameAddress]);

//     // handleChange (Unchanged)
//     const handleChange = (e) => {
//         const { name, value, type, checked } = e.target;
//         setFormData((prevData) => {
//             const newData = { ...prevData, [name]: type === "checkbox" ? checked : value };

//             if (name === "sameAddress" && checked) {
//                 newData.presentAddress = newData.permanentAddress;
//             } else if (name === "permanentAddress" && newData.sameAddress) {
//                 newData.presentAddress = value;
//             }
//             return newData;
//         });

//         if (validationErrors[name]) {
//             setValidationErrors(prevErrors => {
//                 const newErrors = { ...prevErrors };
//                 delete newErrors[name];
//                 return newErrors;
//             });
//         }
//     };
    
//     // validateForm (Unchanged)
//     const validateForm = () => {
//         let errors = {};
//         let isValid = true;
//         const allFields = [
//             ...clientDetailsFields, 
//             ...caseDetailsFields,
//             // Include explicitly defined fields not in the loops
//             { name: "category", required: true },
//             { name: "subCategory", required: true },
//             { name: "presentAddress", required: !formData.sameAddress },
//             // Note: Conditional required fields should be checked against the form state
//             { name: "previouslyHandledLawyer", required: isExistingClient, label: "Previously Handled Lawyer Name" }, 
//             { name: "supportingDocumentsType", required: isExistingClient, label: "Supporting Documents Type" },
//             { name: "supportingDocs", required: false }, 
//         ].filter(field => field.required);

//         allFields.forEach(field => {
//             const value = formData[field.name];
            
//             // Check for empty string, null, or undefined
//             if (!value || (typeof value === 'string' && value.trim() === "")) {
//                 errors[field.name] = `${field.label || field.name} is required.`; // Use label for better message
//                 isValid = false;
//                 return;
//             }

//             // Custom validation (e.g., minLength, regex)
//             if (field.validation) {
//                 if (field.validation.minLength && value.length < field.validation.minLength) {
//                     errors[field.name] = field.validation.message;
//                     isValid = false;
//                 }
//                 if (field.validation.regex && !field.validation.regex.test(value)) {
//                     errors[field.name] = field.validation.message;
//                     isValid = false;
//                 }
//             }
//         });

//         setValidationErrors(errors);
//         return isValid;
//     };


//     // 🛠️ API Data Transformation
//     const transformDataToApiFormat = (data) => {
//         // Map form field names (camelCase) to API column names (snake_case)
//         const transformedData = {
//             "category": data.category,
//             "sub_category": data.subCategory,
//             // Assuming lawyer_id is a known static or context value (e.g., from auth context)
//             "lawyer_id": 1, // Placeholder value - replace with actual lawyer ID
//             "case_id": data.caseId,
//             "client_id": data.clientId, 
//             "client_name": data.clientName, 
//             "mobile_number": data.mobile, 
//             "alternate_mobile_number": data.altMobile, 
//             "j_state": data.state, // Jurisdiction State
//             "j_district": data.district, 
//             "j_court": data.town, // Mapped 'town' to 'j_court' based on the API key names
//             "email_id": data.email, 
//             "permanent_address": data.permanentAddress, 
//             "present_address": data.presentAddress, 
//             "case_subject": data.caseSubject, 
//             "opp_details": data.opponentDetails, 
//             "case_desp": data.description, // Mapped 'description' to 'case_desp'
//             "other_desp": data.otherDescription, 
//             "remarks": data.remarks, 
//             "needed_action": data.action, // Mapped 'action' to 'needed_action'
//             "office_use_only": "", // Set as empty string (no corresponding field in form)
//             "created_time": new Date().toISOString(), // Current timestamp
//             "modified_time": null, 
//             "modified_by": data.advocateName, 
//             "is_active": "yes", // Default value
//             "supporting_docs": data.supportingDocs,
//             // Additional fields based on isExistingClient status might be needed here, 
//             // but the provided API schema is simpler, so only form fields are mapped.
//         };

//         // Filter out empty strings/nulls for fields the API might prefer to omit if empty
//         Object.keys(transformedData).forEach(key => {
//             if (transformedData[key] === "" || transformedData[key] === null || transformedData[key] === undefined) {
//                 delete transformedData[key];
//             }
//         });

//         // The API expects a 'data' array containing the object
//         return { "data": [transformedData] };
//     };


//     // 🚀 Updated handleSubmit with API POST call
//     const handleSubmit = async (e) => {
//         e.preventDefault();
        
//         if (!validateForm()) {
//             console.log("Form has validation errors:", validationErrors);
//             window.scrollTo({ top: 0, behavior: 'smooth' }); 
//             alert("Please correct the errors in the form before submitting.");
//             return;
//         }

//         setIsSubmitting(true);
//         const apiPayload = transformDataToApiFormat(formData);
//         console.log("API Payload:", apiPayload);

//         try {
//             const response = await fetch(API_URL, {
//                 method: 'POST',
//                 headers: {
//                     'Content-Type': 'application/json',
//                     // Add authorization headers if needed, e.g., 'Authorization': `Bearer ${token}`
//                 },
//                 body: JSON.stringify(apiPayload),
//             });

//             if (!response.ok) {
//                 // Read the response body for detailed server error message
//                 const errorData = await response.json();
//                 throw new Error(errorData.message || `HTTP error! Status: ${response.status}`);
//             }

//             const result = await response.json();
//             console.log("API Success Response:", result);
//             alert("✅ Case registered successfully!");
//             // Optionally: Reset form after successful submission
//             // setFormData(initialFormData); 

//         } catch (error) {
//             console.error("API Submission Error:", error);
//             alert(`❌ Submission failed: ${error.message}. Please check the console for details.`);
//         } finally {
//             setIsSubmitting(false);
//         }
//     };
    
//     // --- Reusable Form Input Component (Unchanged) ---
//     const FormInput = ({ field }) => {
//         // Only render field if no showIf is present, or if it evaluates to true
//         if (field.showIf && !field.showIf(formData)) {
//             return null;
//         }

//         const hasError = validationErrors[field.name];
//         let className = inputStyle(hasError);
//         let disabled = false;
        
//         if (field.name === 'presentAddress' && formData.sameAddress) {
//             className += " bg-gray-200 cursor-not-allowed";
//             disabled = true;
//         }

//         const commonProps = {
//             name: field.name,
//             value: formData[field.name] || '',
//             onChange: handleChange,
//             className: className,
//             disabled: disabled,
//             rows: field.rows,
//         };

//         let inputElement;

//         switch (field.type) {
//             case 'select':
//                 inputElement = (
//                     <select {...commonProps}>
//                         {field.options.map(opt => (
//                             <option key={opt} value={opt}>{opt}</option>
//                         ))}
//                     </select>
//                 );
//                 break;
//             case 'textarea':
//                 inputElement = <textarea {...commonProps} />;
//                 break;
//             default: // text, email, etc.
//                 inputElement = <input type={field.type} {...commonProps} />;
//         }

//         return (
//             <div className={field.span ? `md:col-span-${field.span}` : ''}>
//                 <label className="block mb-1 text-sm font-medium">
//                     {field.label} {field.required && '*'}
//                 </label>
//                 {inputElement}
//                 {hasError && <p className={errorTextStyle}>{hasError}</p>}
//                 {field.note && <p className="text-xs mt-1 text-gray-400">{field.note}</p>}
//             </div>
//         );
//     };


//     // --- Render Logic (Small change to the submit button to handle loading state) ---
//     return (
//         <div className="w-full font-inter">
//             <div className={`py-12 px-4 sm:px-6 rounded bg-[#174C98] text-white`}>
//                 <div className="mx-auto rounded-xl">
//                     <form onSubmit={handleSubmit} className="space-y-8">
                        
//                         {/* Client Details Section (Unchanged) */}
//                         <div className="border-b border-gray-600 pb-6">
//                             <div className="flex items-center justify-between mb-8">
//                                 <div className="flex-1 ml-20 text-center text-xl font-bold text-white">
//                                     CLIENT DETAILS
//                                 </div>
//                                 <div className="flex gap-2 text-sm font-medium">
//                                     {["New", "Existing"].map((opt) => (
//                                         <label key={opt} className="flex items-center gap-2 cursor-pointer text-white">
//                                             <input
//                                                 type="radio"
//                                                 name="status"
//                                                 value={opt}
//                                                 checked={formData.status === opt}
//                                                 onChange={handleChange}
//                                                 className="form-radio h-5 w-5 text-[#FF9900] border-gray-400 focus:ring-[#FF9900]"
//                                             />
//                                             {opt} Client
//                                         </label>
//                                     ))}
//                                 </div>
//                             </div>
                            
//                             {/* Categories (Handled outside the main loop due to specific positioning/styling) */}
//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//                                 <FormInput field={{ name: "category", label: "Category", type: "select", required: true, options: ["Civil", "Criminal", "Family"], span: 1 }} />
//                                 <FormInput field={{ name: "subCategory", label: "Sub Category", type: "select", required: true, options: ["FCOP", "DVC", "490 A", "Child custody"], span: 1 }} />
//                                 {/* Empty space or other field */}
//                             </div>

//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                                 {/* Data-driven rendering of main client fields */}
//                                 {clientDetailsFields.map(field => (
//                                     <FormInput key={field.name} field={field} />
//                                 ))}

//                                 {/* Same Address Checkbox (Specific logic, kept outside loop) */}
//                                 <div className="md:col-span-3 flex items-center gap-3">
//                                     <input
//                                         type="checkbox"
//                                         name="sameAddress"
//                                         checked={formData.sameAddress}
//                                         onChange={handleChange}
//                                         className="form-checkbox h-5 w-5 text-[#FF9900] rounded border-gray-400 focus:ring-[#FF9900]"
//                                     />
//                                     <span className="text-sm font-medium">Present Address same as Permanent Address</span>
//                                 </div>

//                                 {/* Present Address (Specific logic for enabling/disabling) */}
//                                 <FormInput field={{ name: "presentAddress", label: "Present Address", type: "textarea", required: true, span: 3, rows: 3 }} />
//                             </div>
//                         </div>

//                         {/* Previous Lawyer Details Section (Conditional) */}
//                         {isExistingClient && (
//                             <div className="pt-6 border-b border-gray-600 pb-6">
//                                 <h2 className="text-2xl font-bold mb-6 text-center text-[#FF9900]">PREVIOUS LAWYER DETAILS</h2>
//                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                                     <FormInput field={{ 
//                                         name: "previouslyHandledLawyer", 
//                                         label: "* Previously Handled lawyer Name", 
//                                         type: "select", 
//                                         required: true, 
//                                         options: ["Select from dropdown", "adv1", "adv2", "other"], // Values need to match state options
//                                         span: 1 
//                                     }} />

//                                     <FormInput field={{ 
//                                         name: "advocateName", 
//                                         label: "Type Advocate Name", 
//                                         type: "text", 
//                                         required: false, 
//                                         placeholder: "Self", 
//                                         note: 'If handled by yourself or current firm, use "Self".',
//                                         span: 1 
//                                     }} />
//                                 </div>
//                             </div>
//                         )}
                        
//                         {/* Supporting Documents Section (Mix of data-driven and manual) */}
//                         <div className="pt-6 border-b border-gray-600 pb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//                             {isExistingClient && (
//                                 <FormInput field={{ 
//                                     name: "supportingDocumentsType", 
//                                     label: "Supporting Documents Type", 
//                                     type: "select", 
//                                     required: true, 
//                                     options: ["Select from dropdown", "self", "court"], 
//                                     span: 1 
//                                 }} />
//                             )}

//                             {/* Supporting Documents Textarea/Link Area - Keeping this manual for button logic */}
//                             <div className={`md:col-span-3 ${isExistingClient ? 'lg:col-span-2' : ''}`}>
//                                 <label className="block mb-1 text-sm font-medium">Supporting Documents * (Textarea acts as placeholder for document list)</label>
//                                 <textarea
//                                     name="supportingDocs"
//                                     value={formData.supportingDocs}
//                                     onChange={handleChange}
//                                     className={inputStyle(validationErrors.supportingDocs)}
//                                     rows="2"
//                                 />
//                                 {validationErrors.supportingDocs && <p className={errorTextStyle}>{validationErrors.supportingDocs}</p>}
//                                 <button
//                                     type="button"
//                                     className="bg-red-600 hover:bg-red-700 text-white font-medium px-4 py-1 mt-2 rounded-lg transition duration-200"
//                                 >
//                                     Add Document Link
//                                 </button>
//                             </div>
//                         </div>


//                         {/* Case Details Section (Unchanged) */}
//                         <div className="pt-6">
//                             <h2 className="text-2xl font-bold mb-6 text-center text-[#FF9900]">CASE DETAILS</h2>
//                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                                 {/* Data-driven rendering of case detail fields */}
//                                 {caseDetailsFields.map(field => (
//                                     <FormInput key={field.name} field={field} />
//                                 ))}
//                             </div>
//                         </div>

//                         {/* Submit Button Section */}
//                         <div className="pt-8 flex justify-center">
//                             <button type="submit" className={buttonPrimary} disabled={isSubmitting}>
//                                 {isSubmitting ? 'Registering...' : 'Register Case'}
//                             </button>
//                         </div>
//                     </form>
//                 </div>
//             </div>
//         </div>
//     );
// };
// export default CaseRegister;








// import React, { useState, useEffect } from 'react';

// const clientDetailsFields = [
//   { name: "clientId", label: "Client ID", type: "text", required: true, span: 1 },
//   { name: "courtFileNumber", label: "Court File Number", type: "text", required: true, showIf: (data) => data.status === 'Existing', span: 1 },
//   { name: "clientName", label: "Client Name", type: "text", required: true, span: 1 },
//   { name: "mobile", label: "Mobile Number", type: "text", required: true, span: 1 },
//   { name: "altMobile", label: "Alternate Mobile Number", type: "text", required: false, span: 1 },
//   { name: "state", label: "Jurisdiction State", type: "text", required: true, span: 1 },
//   { name: "district", label: "Jurisdiction District", type: "text", required: true, span: 1 },
//   { name: "town", label: "Jurisdiction Town", type: "text", required: true, span: 1 },
//   { name: "email", label: "Email ID", type: "email", required: true, span: 1, validation: { regex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email format." } },
//   { name: "permanentAddress", label: "Permanent Address", type: "textarea", required: true, span: 3, rows: 3 },
// ];

// const caseDetailsFields = [
//   { name: "caseSubject", label: "Case Subject", type: "text", required: true, span: 3 },
//   { name: "opponentDetails", label: "Opponent Details", type: "textarea", required: true, span: 3, rows: 3 },
//   { name: "description", label: "Case Description", type: "textarea", required: true, span: 3, rows: 4, validation: { minLength: 10, message: "Description must be at least 10 characters." } },
//   { name: "otherDescription", label: "Other Description", type: "textarea", required: true, span: 3, rows: 4, validation: { minLength: 10, message: "Other Description must be at least 10 characters." } },
//   { name: "remarks", label: "Remarks", type: "textarea", required: true, span: 3, rows: 2 },
//   { name: "action", label: "Action", type: "select", required: true, options: ["Immediate", "High Priority", "Medium Priority", "Low Priority"], span: 1 },
// ];

// const initialFormData = {
//   category: "Family",
//   subCategory: "FCOP",
//   clientId: "",
//   caseId: "",
//   clientName: "",
//   mobile: "",
//   altMobile: "",
//   state: "",
//   district: "",
//   town: "",
//   email: "",
//   permanentAddress: "",
//   presentAddress: "",
//   sameAddress: false,
//   status: "New",
//   courtFileNumber: "",
//   supportingDocumentsType: "",
//   previouslyHandledLawyer: "",
//   advocateName: "Self",
//   caseSubject: "",
//   opponentDetails: "",
//   description: "",
//   otherDescription: "",
//   supportingDocs: "",
//   remarks: "",
//   action: "Immediate",
// };

// const API_URL = "https://lawoctor.vercel.app/case_register";

// const CaseRegister = () => {
//   const inputStyle = (hasError) => `w-full p-3 text-gray-900 bg-gray-50 rounded-lg border focus:ring-[#FF9900] focus:border-[#FF9900] ${hasError ? 'border-red-500' : 'border-gray-300'}`;
//   const buttonPrimary = "bg-[#FF9900] hover:bg-[#E68A00] text-white font-semibold px-6 py-2 rounded-lg transition duration-200 shadow-md";
//   const errorTextStyle = "text-red-400 text-xs mt-1";

//   const [formData, setFormData] = useState(initialFormData);
//   const [validationErrors, setValidationErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isFetching, setIsFetching] = useState(false);
//   const isExistingClient = formData.status === 'Existing';

//   useEffect(() => {
//     if (formData.sameAddress) {
//       setFormData(prevData => ({
//         ...prevData,
//         presentAddress: prevData.permanentAddress
//       }));
//     }
//   }, [formData.permanentAddress, formData.sameAddress]);

//   const handleChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData((prevData) => {
//       const newData = { ...prevData, [name]: type === "checkbox" ? checked : value };
//       if (name === "sameAddress" && checked) {
//         newData.presentAddress = newData.permanentAddress;
//       } else if (name === "permanentAddress" && newData.sameAddress) {
//         newData.presentAddress = value;
//       }
//       return newData;
//     });
//     if (validationErrors[name]) {
//       setValidationErrors(prev => {
//         const newErrors = { ...prev };
//         delete newErrors[name];
//         return newErrors;
//       });
//     }
//   };

//   const validateForm = () => {
//     let errors = {};
//     let isValid = true;
//     const allFields = [
//       ...clientDetailsFields,
//       ...caseDetailsFields,
//       { name: "category", required: true },
//       { name: "subCategory", required: true },
//       { name: "presentAddress", required: !formData.sameAddress },
//       { name: "previouslyHandledLawyer", required: isExistingClient, label: "Previously Handled Lawyer Name" },
//       { name: "supportingDocumentsType", required: isExistingClient, label: "Supporting Documents Type" },
//       { name: "supportingDocs", required: false },
//     ].filter(f => f.required);

//     allFields.forEach(f => {
//       const value = formData[f.name];
//       if (!value || (typeof value === 'string' && value.trim() === "")) {
//         errors[f.name] = `${f.label || f.name} is required.`;
//         isValid = false;
//         return;
//       }
//       if (f.validation) {
//         if (f.validation.minLength && value.length < f.validation.minLength) {
//           errors[f.name] = f.validation.message;
//           isValid = false;
//         }
//         if (f.validation.regex && !f.validation.regex.test(value)) {
//           errors[f.name] = f.validation.message;
//           isValid = false;
//         }
//       }
//     });
//     setValidationErrors(errors);
//     return isValid;
//   };

//   // 🔹 Fetch Case Details Function
//   const fetchCaseDetails = async () => {
//     if (!formData.caseId) {
//       alert("Please enter a Case ID before fetching details.");
//       return;
//     }
//     setIsFetching(true);
//     try {
//       const response = await fetch("https://lawoctor.vercel.app/case", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ case_id: formData.caseId }),
//       });
//       if (!response.ok) throw new Error(`Fetch failed: ${response.status}`);
//       const result = await response.json();

//       if (result.status === "200" && result.data) {
//         const d = result.data;
//         const updated = {
//           ...formData,
//           category: d.category || "",
//           subCategory: d.sub_category || "",
//           clientId: d.client_id || "",
//           clientName: d.client_name || "",
//           mobile: d.mobile_number || "",
//           altMobile: d.alternate_mobile_number || "",
//           state: d.j_state || "",
//           district: d.j_district || "",
//           town: d.j_court || "",
//           email: d.email_id || "",
//           permanentAddress: d.permanent_address || "",
//           presentAddress: d.present_address || "",
//           caseSubject: d.case_subject || "",
//           opponentDetails: d.opp_details || "",
//           description: d.case_desp || "",
//           otherDescription: d.other_desp || "",
//           remarks: d.remarks || "",
//           action: d.needed_action || "Immediate",
//           advocateName: d.modified_by || "Self",
//           supportingDocs: Array.isArray(d.supporting_docs)
//             ? d.supporting_docs.join(", ")
//             : d.supporting_docs || "",
//           status: "Existing",
//         };
//         setFormData(updated);
//         alert("✅ Case details fetched successfully!");
//       } else {
//         alert("⚠️ No case found for this Case ID.");
//       }
//     } catch (err) {
//       console.error("Fetch Error:", err);
//       alert(`❌ Error fetching details: ${err.message}`);
//     } finally {
//       setIsFetching(false);
//     }
//   };

//   const transformDataToApiFormat = (d) => ({
//     data: [{
//       category: d.category,
//       sub_category: d.subCategory,
//       lawyer_id: 1,
//       case_id: d.caseId,
//       client_id: d.clientId,
//       client_name: d.clientName,
//       mobile_number: d.mobile,
//       alternate_mobile_number: d.altMobile,
//       j_state: d.state,
//       j_district: d.district,
//       j_court: d.town,
//       email_id: d.email,
//       permanent_address: d.permanentAddress,
//       present_address: d.presentAddress,
//       case_subject: d.caseSubject,
//       opp_details: d.opponentDetails,
//       case_desp: d.description,
//       other_desp: d.otherDescription,
//       remarks: d.remarks,
//       needed_action: d.action,
//       office_use_only: "",
//       created_time: new Date().toISOString(),
//       modified_time: null,
//       modified_by: d.advocateName,
//       is_active: "yes",
//       supporting_docs: d.supportingDocs,
//     }]
//   });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) {
//       alert("Please correct the errors before submitting.");
//       return;
//     }
//     setIsSubmitting(true);
//     const payload = transformDataToApiFormat(formData);
//     try {
//       const res = await fetch(API_URL, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(payload),
//       });
//       if (!res.ok) throw new Error(`HTTP error: ${res.status}`);
//       const result = await res.json();
//       console.log("✅ API Success:", result);
//       alert("✅ Case registered successfully!");
//     } catch (err) {
//       console.error("API Error:", err);
//       alert(`❌ Submission failed: ${err.message}`);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const FormInput = ({ field }) => {
//     if (field.showIf && !field.showIf(formData)) return null;
//     const hasError = validationErrors[field.name];
//     let className = inputStyle(hasError);
//     let disabled = false;
//     if (field.name === 'presentAddress' && formData.sameAddress) {
//       className += " bg-gray-200 cursor-not-allowed";
//       disabled = true;
//     }

//     const common = { name: field.name, value: formData[field.name] || '', onChange: handleChange, className, disabled, rows: field.rows };
//     let inputElement;
//     switch (field.type) {
//       case 'select': inputElement = (
//         <select {...common}>
//           {field.options.map(o => <option key={o} value={o}>{o}</option>)}
//         </select>
//       ); break;
//       case 'textarea': inputElement = <textarea {...common} />; break;
//       default: inputElement = <input type={field.type} {...common} />;
//     }
//     return (
//       <div className={field.span ? `md:col-span-${field.span}` : ''}>
//         <label className="block mb-1 text-sm font-medium">{field.label} {field.required && '*'}</label>
//         {inputElement}
//         {hasError && <p className={errorTextStyle}>{hasError}</p>}
//       </div>
//     );
//   };

//   return (
//     <div className="w-full font-inter">
//       <div className="py-12 px-4 sm:px-6 rounded bg-[#174C98] text-white">
//         <div className="mx-auto rounded-xl">
//           <form onSubmit={handleSubmit} className="space-y-8">
//             <div className="border-b border-gray-600 pb-6">
//               <div className="flex items-center justify-between mb-8">
//                 <div className="flex-1 ml-20 text-center text-xl font-bold text-white">CLIENT DETAILS</div>
//                 <div className="flex gap-2 text-sm font-medium">
//                   {["New", "Existing"].map(opt => (
//                     <label key={opt} className="flex items-center gap-2 cursor-pointer">
//                       <input type="radio" name="status" value={opt} checked={formData.status === opt} onChange={handleChange} className="form-radio h-5 w-5 text-[#FF9900]" />
//                       {opt} Client
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//                 <FormInput field={{ name: "category", label: "Category", type: "select", required: true, options: ["Civil", "Criminal", "Family"] }} />
//                 <FormInput field={{ name: "subCategory", label: "Sub Category", type: "select", required: true, options: ["FCOP", "DVC", "490 A", "Child custody"] }} />

//                 <div>
//                   <label className="block mb-1 text-sm font-medium">Case ID *</label>
//                   <div className="flex gap-2">
//                     <input
//                       type="text"
//                       name="caseId"
//                       value={formData.caseId}
//                       onChange={handleChange}
//                       className={inputStyle(validationErrors.caseId)}
//                     />
//                     <button
//                       type="button"
//                       onClick={fetchCaseDetails}
//                       disabled={isFetching}
//                       className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg"
//                     >
//                       {isFetching ? "Fetching..." : "Fetch"}
//                     </button>
//                   </div>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 {clientDetailsFields.map(f => <FormInput key={f.name} field={f} />)}
//                 <div className="md:col-span-3 flex items-center gap-3">
//                   <input type="checkbox" name="sameAddress" checked={formData.sameAddress} onChange={handleChange} className="form-checkbox h-5 w-5 text-[#FF9900]" />
//                   <span>Present Address same as Permanent Address</span>
//                 </div>
//                 <FormInput field={{ name: "presentAddress", label: "Present Address", type: "textarea", required: true, span: 3, rows: 3 }} />
//               </div>
//             </div>

//             {isExistingClient && (
//               <div className="pt-6 border-b border-gray-600 pb-6">
//                 <h2 className="text-2xl font-bold mb-6 text-center text-[#FF9900]">PREVIOUS LAWYER DETAILS</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                   <FormInput field={{ name: "previouslyHandledLawyer", label: "Previously Handled Lawyer Name", type: "select", required: true, options: ["Select from dropdown", "adv1", "adv2", "other"] }} />
//                   <FormInput field={{ name: "advocateName", label: "Type Advocate Name", type: "text", required: false, placeholder: "Self" }} />
//                 </div>
//               </div>
//             )}

//             <div className="pt-6 border-b border-gray-600 pb-6 grid grid-cols-1 md:grid-cols-3 gap-6">
//               {isExistingClient && (
//                 <FormInput field={{ name: "supportingDocumentsType", label: "Supporting Documents Type", type: "select", required: true, options: ["Select from dropdown", "self", "court"] }} />
//               )}
//               <div className="md:col-span-3">
//                 <label className="block mb-1 text-sm font-medium">Supporting Documents</label>
//                 <textarea name="supportingDocs" value={formData.supportingDocs} onChange={handleChange} className={inputStyle(validationErrors.supportingDocs)} rows="2" />
//               </div>
//             </div>

//             <div className="pt-6">
//               <h2 className="text-2xl font-bold mb-6 text-center text-[#FF9900]">CASE DETAILS</h2>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//                 {caseDetailsFields.map(f => <FormInput key={f.name} field={f} />)}
//               </div>
//             </div>

//             <div className="pt-8 flex justify-center">
//               <button type="submit" className={buttonPrimary} disabled={isSubmitting}>
//                 {isSubmitting ? 'Registering...' : 'Register Case'}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CaseRegister;



// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const CaseRegister = () => {
//   const initialFormData = {
//     clientId: "",
//     caseId: "",
//     clientName: "",
//     mobile: "",
//     altMobile: "",
//     state: "",
//     district: "",
//     town: "",
//     email: "",
//     category: "Family",
//     subCategory: "FCOP",
//     status: "New",
//     permanentAddress: "",
//     presentAddress: "",
//     caseSubject: "",
//     courtFileNumber: "",
//     opponentDetails: "",
//     description: "",
//     otherDescription: "",
//     supportingDocs: "",
//     remarks: "",
//   };

//   const session = JSON.parse(sessionStorage.getItem("user"));
//   const clientId = session?.user_id;

//   const [formData, setFormData] = useState(initialFormData);

//   const categories = ["Family", "Criminal", "Civil", "Property"];
//   const subCategories = ["FCOP", "Divorce", "Child Custody", "Property Dispute"];

//   const largeFields = [
//     "opponentDetails",
//     "description",
//     "otherDescription",
//     "supportingDocs",
//     "remarks",
//   ];

//   const textareaFields = ["permanentAddress", "presentAddress", ...largeFields];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleStatusChange = (e) => {
//     const { value } = e.target;
//     if (value === "New") {
//       setFormData({ ...initialFormData, status: "New" });
//     } else {
//       setFormData((prev) => ({ ...prev, status: "Existing" }));
//     }
//   };

//   useEffect(() => {
//     const fetchCaseData = async () => {
//       if (formData.status === "Existing" && formData.caseId) {
//         try {
//           const response = await axios.post(
//             "https://lawoctor.vercel.app/case",
//             { case_id: formData.caseId },
//             { headers: { "Content-Type": "application/json" } }
//           );

//           if (response.data?.data) {
//             const data = response.data.data;
//             setFormData({
//               clientId: data.client_id,
//               caseId: data.case_id,
//               clientName: data.client_name,
//               mobile: data.mobile_number,
//               altMobile: data.alternate_mobile_number,
//               state: data.j_state,
//               district: data.j_district,
//               town: data.j_court,
//               email: data.email_id,
//               category: data.category.charAt(0).toUpperCase() + data.category.slice(1),
//               subCategory: data.sub_category,
//               caseSubject: data.case_subject,
//               courtFileNumber: data.case_id,
//               opponentDetails: data.opp_details,
//               description: data.case_desp,
//               otherDescription: data.other_desp,
//               permanentAddress: data.permanent_address,
//               presentAddress: data.present_address,
//               remarks: data.remarks,
//               supportingDocs: data.supporting_docs || "",
//               status: "Existing",
//             });
//           }
//         } catch (error) {
//           console.error("Error fetching case data:", error);
//         }
//       }
//     };

//     fetchCaseData();
//   }, [formData.caseId, formData.status]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(formData);
//     alert("Form submitted! Check console for data.");
//   };

//   const fieldOrder = Object.keys(initialFormData);

//   const isAfterPresentAddress = (key, index) => {
//     const presentAddressIndex = fieldOrder.indexOf("presentAddress");
//     return index > presentAddressIndex;
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-8 bg-[#174C98] rounded-lg shadow-lg">
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="flex justify-between items-center mb-6">
//           <div className="flex-1">
//             <h2 className="text-2xl font-semibold text-white text-center">
//               Case Register Form
//             </h2>
//           </div>

//           <div className="flex gap-6">
//             {["New", "Existing"].map((status) => (
//               <label key={status} className="text-white flex items-center gap-2">
//                 <input
//                   type="radio"
//                   name="status"
//                   value={status}
//                   checked={formData.status === status}
//                   onChange={handleStatusChange}
//                   className="accent-white"
//                 />
//                 {status}
//               </label>
//             ))}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Category</label>
//             <select
//               name="category"
//               value={formData.category}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {categories.map((cat) => (
//                 <option key={cat} value={cat}>{cat}</option>
//               ))}
//             </select>
//           </div>
//           <div></div>
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Sub Category</label>
//             <select
//               name="subCategory"
//               value={formData.subCategory}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {subCategories.map((sub) => (
//                 <option key={sub} value={sub}>{sub}</option>
//               ))}
//             </select>
//           </div>
//         </div>

        
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {fieldOrder.map((key, index) => {
//             const value = formData[key];

//             if (["status", "category", "subCategory"].includes(key)) return null;

//             if (textareaFields.includes(key)) {
//               return (
//                 <div key={key} className="flex flex-col md:col-span-3">
//                   <label className="text-white mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
//                   <textarea
//                     name={key}
//                     value={value}
//                     onChange={handleChange}
//                     className={`p-2 rounded bg-white border border-gray-300 resize-none ${
//                       isAfterPresentAddress(key, index) ? "h-32" : "h-24"
//                     }`}
//                     placeholder={`Enter ${key.replace(/([A-Z])/g, ' $1').trim()}`}
//                   />
//                   {key === "supportingDocs" && (
//                     <div className="flex justify-end">
//                       <button
//                         type="button"
//                         className="mt-2 bg-red-600 text-white font-semibold px-4 py-2 rounded w-32 hover:bg-red-700"
//                         onClick={() => alert("Upload clicked!")}
//                       >
//                         Add
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               );
//             }

//             let inputType = "text";
//             if (key === "email") inputType = "email";
//             if (key === "mobile" || key === "altMobile") inputType = "tel";

//             return (
//               <div key={key} className="flex flex-col">
//                 <label className="text-white mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
//                 <input
//                   type={inputType}
//                   name={key}
//                   value={value}
//                   onChange={handleChange}
//                   className="p-2 rounded bg-white border border-gray-300"
//                   placeholder={`Enter ${key.replace(/([A-Z])/g, ' $1').trim()}`}
//                 />
//               </div>
//             );
//           })}
//         </div>

//         <div className="flex justify-center">
//           <button
//             type="submit"
//             className="mt-4 bg-white text-[#174C98] font-semibold px-6 py-2 rounded hover:bg-gray-100 transition duration-150"
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CaseRegister;



// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const CaseRegister = () => {
//   const initialFormData = {
//     clientId: "",
//     caseId: "",
//     clientName: "",
//     mobile: "",
//     altMobile: "",
//     state: "",
//     district: "",
//     town: "",
//     email: "",
//     category: "Family",
//     subCategory: "FCOP",
//     status: "New",
//     permanentAddress: "",
//     presentAddress: "",
//     caseSubject: "",
//     courtFileNumber: "",
//     opponentDetails: "",
//     description: "",
//     otherDescription: "",
//     supportingDocs: null,
//     remarks: "",
//   };

//   const session = JSON.parse(sessionStorage.getItem("user"));
//   const clientId = session?.user_id;

//   const [formData, setFormData] = useState(initialFormData);

//   const categories = ["Family", "Criminal", "Civil", "Property"];
//   const subCategories = ["FCOP", "Divorce", "Child Custody", "Property Dispute"];

//   const largeFields = [
//     "opponentDetails",
//     "description",
//     "otherDescription",
//     "supportingDocs",
//     "remarks",
//   ];

//   const textareaFields = ["permanentAddress", "presentAddress", ...largeFields];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     setFormData({ ...formData, supportingDocs: e.target.files[0] });
//   };

//   const handleStatusChange = (e) => {
//     const { value } = e.target;
//     if (value === "New") {
//       setFormData({ ...initialFormData, status: "New" });
//     } else {
//       setFormData((prev) => ({ ...prev, status: "Existing" }));
//     }
//   };

//   useEffect(() => {
//     const fetchCaseData = async () => {
//       if (formData.status === "Existing" && formData.caseId) {
//         try {
//           const response = await axios.post(
//             "https://lawoctor.vercel.app/case",
//             { case_id: formData.caseId },
//             { headers: { "Content-Type": "application/json" } }
//           );

//           if (response.data?.data) {
//             const data = response.data.data;
//             setFormData({
//               clientId: data.client_id,
//               caseId: data.case_id,
//               clientName: data.client_name,
//               mobile: data.mobile_number,
//               altMobile: data.alternate_mobile_number,
//               state: data.j_state,
//               district: data.j_district,
//               town: data.j_court,
//               email: data.email_id,
//               category: data.category.charAt(0).toUpperCase() + data.category.slice(1),
//               subCategory: data.sub_category,
//               caseSubject: data.case_subject,
//               courtFileNumber: data.case_id,
//               opponentDetails: data.opp_details,
//               description: data.case_desp,
//               otherDescription: data.other_desp,
//               permanentAddress: data.permanent_address,
//               presentAddress: data.present_address,
//               remarks: data.remarks,
//               supportingDocs: null, // file not prefilled
//               status: "Existing",
//             });
//           }
//         } catch (error) {
//           console.error("Error fetching case data:", error);
//         }
//       }
//     };

//     fetchCaseData();
//   }, [formData.caseId, formData.status]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const formPayload = new FormData();
//       formPayload.append("case_id", formData.caseId);
//       formPayload.append("client_id", formData.clientId);
//       formPayload.append("client_name", formData.clientName);
//       formPayload.append("mobile_number", formData.mobile);
//       formPayload.append("alternate_mobile_number", formData.altMobile);
//       formPayload.append("j_state", formData.state);
//       formPayload.append("j_district", formData.district);
//       formPayload.append("j_court", formData.town);
//       formPayload.append("email_id", formData.email);
//       formPayload.append("permanent_address", formData.permanentAddress);
//       formPayload.append("present_address", formData.presentAddress);
//       formPayload.append("case_subject", formData.caseSubject);
//       formPayload.append("opp_details", formData.opponentDetails);
//       formPayload.append("case_desp", formData.description);
//       formPayload.append("other_desp", formData.otherDescription);
//       formPayload.append("remarks", formData.remarks);
//       formPayload.append("needed_action", ""); // optional
//       formPayload.append("office_use_only", ""); // optional
//       formPayload.append("is_active", "yes");

//       if (formData.supportingDocs) {
//         formPayload.append("supporting_docs", formData.supportingDocs);
//       }

//       const response = await axios.put(
//         "https://lawoctor.vercel.app/case_update",
//         formPayload,
//         {
//           headers: { "Content-Type": "multipart/form-data" },
//         }
//       );

//       console.log("Update response:", response.data);
//       alert("Case updated successfully!");
//     } catch (error) {
//       console.error("Error updating case:", error);
//       alert("Failed to update case. Check console for details.");
//     }
//   };

//   const fieldOrder = Object.keys(initialFormData);

//   const isAfterPresentAddress = (key, index) => {
//     const presentAddressIndex = fieldOrder.indexOf("presentAddress");
//     return index > presentAddressIndex;
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-8 bg-[#174C98] rounded-lg shadow-lg">
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-semibold text-white text-center flex-1">
//             Case Register Form
//           </h2>

//           <div className="flex gap-6">
//             {["New", "Existing"].map((status) => (
//               <label key={status} className="text-white flex items-center gap-2">
//                 <input
//                   type="radio"
//                   name="status"
//                   value={status}
//                   checked={formData.status === status}
//                   onChange={handleStatusChange}
//                   className="accent-white"
//                 />
//                 {status}
//               </label>
//             ))}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Category</label>
//             <select
//               name="category"
//               value={formData.category}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {categories.map((cat) => (
//                 <option key={cat} value={cat}>{cat}</option>
//               ))}
//             </select>
//           </div>
//           <div></div>
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Sub Category</label>
//             <select
//               name="subCategory"
//               value={formData.subCategory}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {subCategories.map((sub) => (
//                 <option key={sub} value={sub}>{sub}</option>
//               ))}
//             </select>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {fieldOrder.map((key, index) => {
//             const value = formData[key];

//             if (["status", "category", "subCategory"].includes(key)) return null;

//             if (textareaFields.includes(key)) {
//               return (
//                 <div key={key} className="flex flex-col md:col-span-3">
//                   <label className="text-white mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</label>

//                   {key === "supportingDocs" ? (
//                     <input type="file" onChange={handleFileChange} className="mt-2" />
//                   ) : (
//                     <textarea
//                       name={key}
//                       value={value}
//                       onChange={handleChange}
//                       className={`p-2 rounded bg-white border border-gray-300 resize-none ${
//                         isAfterPresentAddress(key, index) ? "h-32" : "h-24"
//                       }`}
//                       placeholder={`Enter ${key.replace(/([A-Z])/g, ' $1').trim()}`}
//                     />
//                   )}
//                 </div>
//               );
//             }

//             let inputType = "text";
//             if (key === "email") inputType = "email";
//             if (key === "mobile" || key === "altMobile") inputType = "tel";

//             return (
//               <div key={key} className="flex flex-col">
//                 <label className="text-white mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
//                 <input
//                   type={inputType}
//                   name={key}
//                   value={value}
//                   onChange={handleChange}
//                   className="p-2 rounded bg-white border border-gray-300"
//                   placeholder={`Enter ${key.replace(/([A-Z])/g, ' $1').trim()}`}
//                 />
//               </div>
//             );
//           })}
//         </div>

//         <div className="flex justify-center">
//           <button
//             type="submit"
//             className="mt-4 bg-white text-[#174C98] font-semibold px-6 py-2 rounded hover:bg-gray-100 transition duration-150"
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CaseRegister;


// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const CaseRegister = () => {
//   const initialFormData = {
//     clientId: "",
//     caseId: "",
//     clientName: "",
//     mobile: "",
//     altMobile: "",
//     state: "",
//     district: "",
//     town: "",
//     email: "",
//     category: "Family",
//     subCategory: "FCOP",
//     status: "New",
//     permanentAddress: "",
//     presentAddress: "",
//     caseSubject: "",
//     courtFileNumber: "",
//     opponentDetails: "",
//     description: "",
//     otherDescription: "",
//     supportingDocs: "",
//     remarks: "",
//   };

//   const session = JSON.parse(sessionStorage.getItem("user"));
//   const lawyerId = session?.user_id;

//   const [formData, setFormData] = useState(initialFormData);

//   const categories = ["Family", "Criminal", "Civil", "Property"];
//   const subCategories = ["FCOP", "Divorce", "Child Custody", "Property Dispute"];

//   const largeFields = [
//     "opponentDetails",
//     "description",
//     "otherDescription",
//     "supportingDocs",
//     "remarks",
//   ];

//   const textareaFields = ["permanentAddress", "presentAddress", ...largeFields];

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "supportingDocs" && files.length > 0) {
//       setFormData({ ...formData, [name]: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleStatusChange = (e) => {
//     const { value } = e.target;
//     if (value === "New") {
//       setFormData({ ...initialFormData, status: "New" });
//     } else {
//       setFormData((prev) => ({ ...prev, status: "Existing" }));
//     }
//   };

//   // Fetch existing case data
//   useEffect(() => {
//     const fetchCaseData = async () => {
//       if (formData.status === "Existing" && formData.caseId) {
//         try {
//           const response = await axios.post(
//             "https://lawoctor.vercel.app/case",
//             { case_id: formData.caseId },
//             { headers: { "Content-Type": "application/json" } }
//           );

//           if (response.data?.data) {
//             const data = response.data.data;
//             setFormData({
//               clientId: data.client_id,
//               caseId: data.case_id,
//               clientName: data.client_name,
//               mobile: data.mobile_number,
//               altMobile: data.alternate_mobile_number,
//               state: data.j_state,
//               district: data.j_district,
//               town: data.j_court,
//               email: data.email_id,
//               category: data.category.charAt(0).toUpperCase() + data.category.slice(1),
//               subCategory: data.sub_category,
//               caseSubject: data.case_subject,
//               courtFileNumber: data.case_id,
//               opponentDetails: data.opp_details,
//               description: data.case_desp,
//               otherDescription: data.other_desp,
//               permanentAddress: data.permanent_address,
//               presentAddress: data.present_address,
//               remarks: data.remarks,
//               supportingDocs: "", // reset file input
//               status: "Existing",
//             });
//           }
//         } catch (error) {
//           console.error("Error fetching case data:", error);
//         }
//       }
//     };

//     fetchCaseData();
//   }, [formData.caseId, formData.status]);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const formPayload = new FormData();

//       const payloadFields = [
//         "category",
//         "subCategory",
//         "clientId",
//         "clientName",
//         "mobile",
//         "altMobile",
//         "state",
//         "district",
//         "town",
//         "email",
//         "permanentAddress",
//         "presentAddress",
//         "caseSubject",
//         "opponentDetails",
//         "description",
//         "otherDescription",
//         "remarks",
//         "supportingDocs",
//       ];

//       payloadFields.forEach((field) => {
//         if (formData[field]) {
//           if (field === "supportingDocs" && formData.supportingDocs instanceof File) {
//             formPayload.append("supporting_docs", formData.supportingDocs);
//           } else {
//             const apiFieldMap = {
//               category: "category",
//               subCategory: "sub_category",
//               clientId: "client_id",
//               clientName: "client_name",
//               mobile: "mobile_number",
//               altMobile: "alternate_mobile_number",
//               state: "j_state",
//               district: "j_district",
//               town: "j_court",
//               email: "email_id",
//               permanentAddress: "permanent_address",
//               presentAddress: "present_address",
//               caseSubject: "case_subject",
//               opponentDetails: "opp_details",
//               description: "case_desp",
//               otherDescription: "other_desp",
//               remarks: "remarks",
//             };
//             formPayload.append(apiFieldMap[field], formData[field]);
//           }
//         }
//       });

//       // Required for update
//       formPayload.append("case_id", formData.caseId);
//       formPayload.append("lawyer_id", lawyerId || "");

//       const response = await axios.put(
//         "https://lawoctor.vercel.app/case_update",
//         formPayload,
//         { headers: { "Content-Type": "multipart/form-data" } }
//       );

//       console.log("Update response:", response.data);
//       alert("Case updated successfully!");

//       // Refresh form data after update
//       if (formData.status === "Existing") {
//         const refreshResponse = await axios.post(
//           "https://lawoctor.vercel.app/case",
//           { case_id: formData.caseId },
//           { headers: { "Content-Type": "application/json" } }
//         );
//         if (refreshResponse.data?.data) {
//           const data = refreshResponse.data.data;
//           setFormData({
//             clientId: data.client_id,
//             caseId: data.case_id,
//             clientName: data.client_name,
//             mobile: data.mobile_number,
//             altMobile: data.alternate_mobile_number,
//             state: data.j_state,
//             district: data.j_district,
//             town: data.j_court,
//             email: data.email_id,
//             category: data.category.charAt(0).toUpperCase() + data.category.slice(1),
//             subCategory: data.sub_category,
//             caseSubject: data.case_subject,
//             courtFileNumber: data.case_id,
//             opponentDetails: data.opp_details,
//             description: data.case_desp,
//             otherDescription: data.other_desp,
//             permanentAddress: data.permanent_address,
//             presentAddress: data.present_address,
//             remarks: data.remarks,
//             supportingDocs: "",
//             status: "Existing",
//           });
//         }
//       }

//     } catch (error) {
//       console.error("Error updating case:", error);
//       alert("Failed to update case.");
//     }
//   };

//   const fieldOrder = Object.keys(initialFormData);

//   const isAfterPresentAddress = (key, index) => {
//     const presentAddressIndex = fieldOrder.indexOf("presentAddress");
//     return index > presentAddressIndex;
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-8 bg-[#174C98] rounded-lg shadow-lg">
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-semibold text-white text-center flex-1">
//             Case Register Form
//           </h2>
//           <div className="flex gap-6">
//             {["New", "Existing"].map((status) => (
//               <label key={status} className="text-white flex items-center gap-2">
//                 <input
//                   type="radio"
//                   name="status"
//                   value={status}
//                   checked={formData.status === status}
//                   onChange={handleStatusChange}
//                   className="accent-white"
//                 />
//                 {status}
//               </label>
//             ))}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Category</label>
//             <select
//               name="category"
//               value={formData.category}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {categories.map((cat) => (
//                 <option key={cat} value={cat}>{cat}</option>
//               ))}
//             </select>
//           </div>
//           <div></div>
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Sub Category</label>
//             <select
//               name="subCategory"
//               value={formData.subCategory}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {subCategories.map((sub) => (
//                 <option key={sub} value={sub}>{sub}</option>
//               ))}
//             </select>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {fieldOrder.map((key, index) => {
//             const value = formData[key];
//             if (["status", "category", "subCategory"].includes(key)) return null;

//             if (textareaFields.includes(key)) {
//               return (
//                 <div key={key} className="flex flex-col md:col-span-3">
//                   <label className="text-white mb-1">
//                     {key.replace(/([A-Z])/g, " $1").trim()}
//                   </label>
//                   <textarea
//                     name={key}
//                     value={value}
//                     onChange={handleChange}
//                     className={`p-2 rounded bg-white border border-gray-300 resize-none ${
//                       isAfterPresentAddress(key, index) ? "h-32" : "h-24"
//                     }`}
//                     placeholder={`Enter ${key.replace(/([A-Z])/g, " $1").trim()}`}
//                   />
//                   {key === "supportingDocs" && (
//                     <div className="flex justify-end">
//                       <input
//                         type="file"
//                         name="supportingDocs"
//                         onChange={handleChange}
//                         className="mt-2"
//                       />
//                     </div>
//                   )}
//                 </div>
//               );
//             }

//             let inputType = "text";
//             if (key === "email") inputType = "email";
//             if (key === "mobile" || key === "altMobile") inputType = "tel";

//             return (
//               <div key={key} className="flex flex-col">
//                 <label className="text-white mb-1">
//                   {key.replace(/([A-Z])/g, " $1").trim()}
//                 </label>
//                 <input
//                   type={inputType}
//                   name={key}
//                   value={value}
//                   onChange={handleChange}
//                   className="p-2 rounded bg-white border border-gray-300"
//                   placeholder={`Enter ${key.replace(/([A-Z])/g, " $1").trim()}`}
//                 />
//               </div>
//             );
//           })}
//         </div>

//         <div className="flex justify-center">
//           <button
//             type="submit"
//             className="mt-4 bg-white text-[#174C98] font-semibold px-6 py-2 rounded hover:bg-gray-100 transition duration-150"
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CaseRegister;


// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const CaseRegister = () => {
//   const initialFormData = {
//     clientId: "",
//     caseId: "",
//     clientName: "",
//     mobile: "",
//     altMobile: "",
//     state: "",
//     district: "",
//     town: "",
//     email: "",
//     category: "Family",
//     subCategory: "FCOP",
//     status: "New",
//     permanentAddress: "",
//     presentAddress: "",
//     caseSubject: "",
//     courtFileNumber: "",
//     opponentDetails: "",
//     description: "",
//     otherDescription: "",
//     supportingDocs: null,
//     remarks: "",
//   };

//   const session = JSON.parse(sessionStorage.getItem("user"));
//   const clientId = session?.user_id;

//   const [formData, setFormData] = useState(initialFormData);

//   const categories = ["Family", "Criminal", "Civil", "Property"];
//   const subCategories = ["FCOP", "Divorce", "Child Custody", "Property Dispute"];

//   const largeFields = [
//     "opponentDetails",
//     "description",
//     "otherDescription",
//     "supportingDocs",
//     "remarks",
//   ];

//   const textareaFields = ["permanentAddress", "presentAddress", ...largeFields];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     setFormData({ ...formData, supportingDocs: e.target.files[0] });
//   };

//   const handleStatusChange = (e) => {
//     const { value } = e.target;
//     if (value === "New") {
//       setFormData({ ...initialFormData, status: "New", clientId });
//     } else {
//       setFormData((prev) => ({ ...prev, status: "Existing" }));
//     }
//   };

//   // Fetch case data for existing case
//   useEffect(() => {
//     const fetchCaseData = async () => {
//       if (formData.status === "Existing" && formData.caseId) {
//         try {
//           const response = await axios.post(
//             "https://lawoctor.vercel.app/case",
//             { case_id: formData.caseId },
//             { headers: { "Content-Type": "application/json" } }
//           );

//           if (response.data?.data) {
//             const data = response.data.data;
//             setFormData({
//               clientId: data.client_id,
//               caseId: data.case_id,
//               clientName: data.client_name,
//               mobile: data.mobile_number,
//               altMobile: data.alternate_mobile_number,
//               state: data.j_state,
//               district: data.j_district,
//               town: data.j_court,
//               email: data.email_id,
//               category:
//                 data.category.charAt(0).toUpperCase() + data.category.slice(1),
//               subCategory: data.sub_category,
//               caseSubject: data.case_subject,
//               courtFileNumber: data.case_id,
//               opponentDetails: data.opp_details,
//               description: data.case_desp,
//               otherDescription: data.other_desp,
//               permanentAddress: data.permanent_address,
//               presentAddress: data.present_address,
//               remarks: data.remarks,
//               supportingDocs: null,
//               status: "Existing",
//             });
//           }
//         } catch (error) {
//           console.error("Error fetching case data:", error);
//         }
//       }
//     };

//     fetchCaseData();
//   }, [formData.caseId, formData.status]);

//   // Handle Submit for both Insert and Update
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const formPayload = new FormData();
//       formPayload.append("case_id", formData.caseId);
//       formPayload.append("client_id", formData.clientId || clientId);
//       formPayload.append("client_name", formData.clientName);
//       formPayload.append("mobile_number", formData.mobile);
//       formPayload.append("alternate_mobile_number", formData.altMobile);
//       formPayload.append("j_state", formData.state);
//       formPayload.append("j_district", formData.district);
//       formPayload.append("j_court", formData.town);
//       formPayload.append("email_id", formData.email);
//       formPayload.append("permanent_address", formData.permanentAddress);
//       formPayload.append("present_address", formData.presentAddress);
//       formPayload.append("case_subject", formData.caseSubject);
//       formPayload.append("opp_details", formData.opponentDetails);
//       formPayload.append("case_desp", formData.description);
//       formPayload.append("other_desp", formData.otherDescription);
//       formPayload.append("remarks", formData.remarks);
//       formPayload.append("needed_action", "");
//       formPayload.append("office_use_only", "");
//       formPayload.append("is_active", "yes");

//       if (formData.supportingDocs) {
//         formPayload.append("supporting_docs", formData.supportingDocs);
//       }

//       let response;

//       if (formData.status === "New") {
//         // Insert New Case
//         response = await axios.post(
//           "https://lawoctor.vercel.app/case_register",
//           formPayload,
//           {
//             headers: { "Content-Type": "multipart/form-data" },
//           }
//         );
//         alert("New case registered successfully!");
//       } else {
//         // Update Existing Case
//         response = await axios.put(
//           "https://lawoctor.vercel.app/case_update",
//           formPayload,
//           {
//             headers: { "Content-Type": "multipart/form-data" },
//           }
//         );
//         alert("Case updated successfully!");
//       }

//       console.log("API Response:", response.data);
//     } catch (error) {
//       console.error("Error submitting case:", error);
//       alert("Failed to submit case. Check console for details.");
//     }
//   };

//   const fieldOrder = Object.keys(initialFormData);

//   const isAfterPresentAddress = (key, index) => {
//     const presentAddressIndex = fieldOrder.indexOf("presentAddress");
//     return index > presentAddressIndex;
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-8 bg-[#174C98] rounded-lg shadow-lg">
//       <form onSubmit={handleSubmit} className="space-y-6">
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-semibold text-white text-center flex-1">
//             Case Register Form
//           </h2>

//           <div className="flex gap-6">
//             {["New", "Existing"].map((status) => (
//               <label
//                 key={status}
//                 className="text-white flex items-center gap-2"
//               >
//                 <input
//                   type="radio"
//                   name="status"
//                   value={status}
//                   checked={formData.status === status}
//                   onChange={handleStatusChange}
//                   className="accent-white"
//                 />
//                 {status}
//               </label>
//             ))}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Category</label>
//             <select
//               name="category"
//               value={formData.category}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {categories.map((cat) => (
//                 <option key={cat} value={cat}>
//                   {cat}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div></div>
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Sub Category</label>
//             <select
//               name="subCategory"
//               value={formData.subCategory}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {subCategories.map((sub) => (
//                 <option key={sub} value={sub}>
//                   {sub}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {fieldOrder.map((key, index) => {
//             const value = formData[key];

//             if (["status", "category", "subCategory"].includes(key)) return null;

//             if (textareaFields.includes(key)) {
//               return (
//                 <div key={key} className="flex flex-col md:col-span-3">
//                   <label className="text-white mb-1">
//                     {key.replace(/([A-Z])/g, " $1").trim()}
//                   </label>

//                   {key === "supportingDocs" ? (
//                     <input type="file" onChange={handleFileChange} className="mt-2" />
//                   ) : (
//                     <textarea
//                       name={key}
//                       value={value}
//                       onChange={handleChange}
//                       className={`p-2 rounded bg-white border border-gray-300 resize-none ${
//                         isAfterPresentAddress(key, index) ? "h-32" : "h-24"
//                       }`}
//                       placeholder={`Enter ${key.replace(/([A-Z])/g, " $1").trim()}`}
//                     />
//                   )}
//                 </div>
//               );
//             }

//             let inputType = "text";
//             if (key === "email") inputType = "email";
//             if (key === "mobile" || key === "altMobile") inputType = "tel";

//             return (
//               <div key={key} className="flex flex-col">
//                 <label className="text-white mb-1">
//                   {key.replace(/([A-Z])/g, " $1").trim()}
//                 </label>
//                 <input
//                   type={inputType}
//                   name={key}
//                   value={value}
//                   onChange={handleChange}
//                   className="p-2 rounded bg-white border border-gray-300"
//                   placeholder={`Enter ${key.replace(/([A-Z])/g, " $1").trim()}`}
//                 />
//               </div>
//             );
//           })}
//         </div>

//         <div className="flex justify-center">
//           <button
//             type="submit"
//             className="mt-4 bg-white text-[#174C98] font-semibold px-6 py-2 rounded hover:bg-gray-100 transition duration-150"
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CaseRegister;

// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const CaseRegister = () => {
//   const initialFormData = {
//     clientId: "",
//     caseId: "",
//     clientName: "",
//     mobile: "",
//     altMobile: "",
//     state: "",
//     district: "",
//     town: "",
//     email: "",
//     category: "Family",
//     subCategory: "FCOP",
//     status: "New",
//     permanentAddress: "",
//     presentAddress: "",
//     caseSubject: "",
//     courtFileNumber: "",
//     opponentDetails: "",
//     description: "",
//     otherDescription: "",
//     supportingDocs: [],
//     remarks: "",
//   };

//   const session = JSON.parse(sessionStorage.getItem("user"));
//   const clientId = session?.user_id;
//   const lawyerId = session?.lawyer_id || "1001"; // fallback

//   const [formData, setFormData] = useState(initialFormData);

//   const categories = ["Family", "Criminal", "Civil", "Property"];
//   const subCategories = ["FCOP", "Divorce", "Child Custody", "Property Dispute"];

//   const largeFields = [
//     "opponentDetails",
//     "description",
//     "otherDescription",
//     "supportingDocs",
//     "remarks",
//   ];

//   const textareaFields = ["permanentAddress", "presentAddress", ...largeFields];

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     setFormData({ ...formData, supportingDocs: Array.from(e.target.files) });
//   };

//   const handleStatusChange = (e) => {
//     const { value } = e.target;
//     if (value === "New") {
//       setFormData({ ...initialFormData, status: "New", clientId });
//     } else {
//       setFormData((prev) => ({ ...prev, status: "Existing" }));
//     }
//   };

//   // Fetch case details for existing case
//   useEffect(() => {
//     const fetchCaseData = async () => {
//       if (formData.status === "Existing" && formData.caseId) {
//         try {
//           const response = await axios.post(
//             "https://lawoctor.vercel.app/case",
//             { case_id: formData.caseId },
//             { headers: { "Content-Type": "application/json" } }
//           );

//           if (response.data?.data) {
//             const data = response.data.data;
//             setFormData({
//               clientId: data.client_id,
//               caseId: data.case_id,
//               clientName: data.client_name,
//               mobile: data.mobile_number,
//               altMobile: data.alternate_mobile_number,
//               state: data.j_state,
//               district: data.j_district,
//               town: data.j_court,
//               email: data.email_id,
//               category:
//                 data.category.charAt(0).toUpperCase() + data.category.slice(1),
//               subCategory: data.sub_category,
//               caseSubject: data.case_subject,
//               courtFileNumber: data.case_id,
//               opponentDetails: data.opp_details,
//               description: data.case_desp,
//               otherDescription: data.other_desp,
//               permanentAddress: data.permanent_address,
//               presentAddress: data.present_address,
//               remarks: data.remarks,
//               supportingDocs: [],
//               status: "Existing",
//             });
//           }
//         } catch (error) {
//           console.error("Error fetching case data:", error);
//         }
//       }
//     };

//     fetchCaseData();
//   }, [formData.caseId, formData.status]);

//   // Handle Submit for both Insert and Update
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const formPayload = new FormData();

//       // Common fields
//       formPayload.append("case_id", formData.caseId);
//       formPayload.append("client_id", formData.clientId || clientId);
//       formPayload.append("client_name", formData.clientName);
//       formPayload.append("mobile_number", formData.mobile);
//       formPayload.append("alternate_mobile_number", formData.altMobile);
//       formPayload.append("j_state", formData.state);
//       formPayload.append("j_district", formData.district);
//       formPayload.append("j_court", formData.town);
//       formPayload.append("email_id", formData.email);
//       formPayload.append("permanent_address", formData.permanentAddress);
//       formPayload.append("present_address", formData.presentAddress);
//       formPayload.append("case_subject", formData.caseSubject);
//       formPayload.append("opp_details", formData.opponentDetails);
//       formPayload.append("case_desp", formData.description);
//       formPayload.append("other_desp", formData.otherDescription);
//       formPayload.append("remarks", formData.remarks);
//       formPayload.append("is_active", "true");

//       let response;

//       if (formData.status === "New") {
//         // 🟢 REGISTER NEW CASE
//         const timestamp = new Date()
//           .toISOString()
//           .replace("T", " ")
//           .substring(0, 19);

//         formPayload.append("category", formData.category);
//         formPayload.append("sub_category", formData.subCategory);
//         formPayload.append("lawyer_id", lawyerId);
//         formPayload.append("needed_action", "Prepare initial documents");
//         formPayload.append("office_use_only", "Handled by A1");
//         formPayload.append("created_time", timestamp);
//         formPayload.append("modified_time", timestamp);
//         formPayload.append("modified_by", "admin");

//         if (formData.supportingDocs.length > 0) {
//           formData.supportingDocs.forEach((file) =>
//             formPayload.append("supporting_docs", file)
//           );
//         }

//         response = await axios.post(
//           "https://lawoctor.vercel.app/case_register",
//           formPayload,
//           { headers: { "Content-Type": "multipart/form-data" } }
//         );

//         alert("✅ New case registered successfully!");
//       } else {
//         // 🟠 UPDATE EXISTING CASE
//         if (formData.supportingDocs.length > 0) {
//           formData.supportingDocs.forEach((file) =>
//             formPayload.append("supporting_docs", file)
//           );
//         }

//         response = await axios.put(
//           "https://lawoctor.vercel.app/case_update",
//           formPayload,
//           { headers: { "Content-Type": "multipart/form-data" } }
//         );

//         alert("✅ Case updated successfully!");
//       }

//       console.log("API Response:", response.data);
//     } catch (error) {
//       console.error("❌ Error submitting case:", error);
//       alert("Failed to submit case. Check console for details.");
//     }
//   };

//   const fieldOrder = Object.keys(initialFormData);

//   const isAfterPresentAddress = (key, index) => {
//     const presentAddressIndex = fieldOrder.indexOf("presentAddress");
//     return index > presentAddressIndex;
//   };

//   return (
//     <div className="max-w-6xl mx-auto p-8 bg-[#174C98] rounded-lg shadow-lg">
//       <form onSubmit={handleSubmit} className="space-y-6">
//         {/* Header + Status */}
//         <div className="flex justify-between items-center mb-6">
//           <h2 className="text-2xl font-semibold text-white text-center flex-1">
//             Case Register Form
//           </h2>
//           <div className="flex gap-6">
//             {["New", "Existing"].map((status) => (
//               <label
//                 key={status}
//                 className="text-white flex items-center gap-2"
//               >
//                 <input
//                   type="radio"
//                   name="status"
//                   value={status}
//                   checked={formData.status === status}
//                   onChange={handleStatusChange}
//                   className="accent-white"
//                 />
//                 {status}
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Category & Subcategory */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Category</label>
//             <select
//               name="category"
//               value={formData.category}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {categories.map((cat) => (
//                 <option key={cat} value={cat}>
//                   {cat}
//                 </option>
//               ))}
//             </select>
//           </div>
//           <div></div>
//           <div className="flex flex-col">
//             <label className="text-white mb-1">Sub Category</label>
//             <select
//               name="subCategory"
//               value={formData.subCategory}
//               onChange={handleChange}
//               className="p-2 rounded bg-white border border-gray-300"
//             >
//               {subCategories.map((sub) => (
//                 <option key={sub} value={sub}>
//                   {sub}
//                 </option>
//               ))}
//             </select>
//           </div>
//         </div>

//         {/* All form fields */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//           {fieldOrder.map((key, index) => {
//             const value = formData[key];
//             if (["status", "category", "subCategory"].includes(key)) return null;

//             if (textareaFields.includes(key)) {
//               return (
//                 <div key={key} className="flex flex-col md:col-span-3">
//                   <label className="text-white mb-1">
//                     {key.replace(/([A-Z])/g, " $1").trim()}
//                   </label>

//                   {key === "supportingDocs" ? (
//                     <input
//                       type="file"
//                       multiple
//                       onChange={handleFileChange}
//                       className="mt-2 text-white"
//                     />
//                   ) : (
//                     <textarea
//                       name={key}
//                       value={value}
//                       onChange={handleChange}
//                       className={`p-2 rounded bg-white border border-gray-300 resize-none ${
//                         isAfterPresentAddress(key, index) ? "h-32" : "h-24"
//                       }`}
//                       placeholder={`Enter ${key.replace(
//                         /([A-Z])/g,
//                         " $1"
//                       ).trim()}`}
//                     />
//                   )}
//                 </div>
//               );
//             }

//             let inputType = "text";
//             if (key === "email") inputType = "email";
//             if (key === "mobile" || key === "altMobile") inputType = "tel";

//             return (
//               <div key={key} className="flex flex-col">
//                 <label className="text-white mb-1">
//                   {key.replace(/([A-Z])/g, " $1").trim()}
//                 </label>
//                 <input
//                   type={inputType}
//                   name={key}
//                   value={value}
//                   onChange={handleChange}
//                   className="p-2 rounded bg-white border border-gray-300"
//                   placeholder={`Enter ${key.replace(/([A-Z])/g, " $1").trim()}`}
//                 />
//               </div>
//             );
//           })}
//         </div>

//         <div className="flex justify-center">
//           <button
//             type="submit"
//             className="mt-4 bg-white text-[#174C98] font-semibold px-6 py-2 rounded hover:bg-gray-100 transition duration-150"
//           >
//             Submit
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default CaseRegister;


import React, { useState, useEffect } from "react";
import axios from "axios";

const CaseRegister = () => {
  const initialFormData = {
    clientId: "",
    caseId: "",
    clientName: "",
    mobile: "",
    altMobile: "",
    state: "",
    district: "",
    town: "",
    email: "",
    category: "Family",
    subCategory: "FCOP",
    status: "New",
    permanentAddress: "",
    presentAddress: "",
    caseSubject: "",
    courtFileNumber: "",
    opponentDetails: "",
    description: "",
    otherDescription: "",
    supportingDocs: [],
    remarks: "",
  };

  const session = JSON.parse(sessionStorage.getItem("user"));
  const clientId = session?.user_id;
  const lawyerId = session?.lawyer_id || "1001"; // fallback

  const [formData, setFormData] = useState(initialFormData);

  const categories = ["Family", "Criminal", "Civil", "Property"];
  const subCategories = ["FCOP", "Divorce", "Child Custody", "Property Dispute"];

  const largeFields = [
    "opponentDetails",
    "description",
    "otherDescription",
    "supportingDocs",
    "remarks",
  ];

  const textareaFields = ["permanentAddress", "presentAddress", ...largeFields];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFormData({ ...formData, supportingDocs: Array.from(e.target.files) });
  };

  const handleStatusChange = (e) => {
    const { value } = e.target;
    if (value === "New") {
      setFormData({ ...initialFormData, status: "New", clientId });
    } else {
      setFormData((prev) => ({ ...prev, status: "Existing" }));
    }
  };

  // Fetch case details for existing case
  useEffect(() => {
    const fetchCaseData = async () => {
      if (formData.status === "Existing" && formData.caseId) {
        try {
          const response = await axios.post(
            "https://lawoctor.vercel.app/case",
            { case_id: formData.caseId },
            { headers: { "Content-Type": "application/json" } }
          );

          if (response.data?.data) {
            const data = response.data.data;
            setFormData({
              clientId: data.client_id,
              caseId: data.case_id,
              clientName: data.client_name,
              mobile: data.mobile_number,
              altMobile: data.alternate_mobile_number,
              state: data.j_state,
              district: data.j_district,
              town: data.j_court,
              email: data.email_id,
              category:
                data.category.charAt(0).toUpperCase() + data.category.slice(1),
              subCategory: data.sub_category,
              caseSubject: data.case_subject,
              courtFileNumber: data.case_id,
              opponentDetails: data.opp_details,
              description: data.case_desp,
              otherDescription: data.other_desp,
              permanentAddress: data.permanent_address,
              presentAddress: data.present_address,
              remarks: data.remarks,
              supportingDocs: [],
              status: "Existing",
            });
          }
        } catch (error) {
          console.error("Error fetching case data:", error);
        }
      }
    };

    fetchCaseData();
  }, [formData.caseId, formData.status]);

  // Handle Submit for both Insert and Update
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formPayload = new FormData();

      // Common fields
      formPayload.append("case_id", formData.caseId);
      formPayload.append("client_id", formData.clientId || clientId);
      formPayload.append("client_name", formData.clientName);
      formPayload.append("mobile_number", formData.mobile);
      formPayload.append("alternate_mobile_number", formData.altMobile);
      formPayload.append("j_state", formData.state);
      formPayload.append("j_district", formData.district);
      formPayload.append("j_court", formData.town);
      formPayload.append("email_id", formData.email);
      formPayload.append("permanent_address", formData.permanentAddress);
      formPayload.append("present_address", formData.presentAddress);
      formPayload.append("case_subject", formData.caseSubject);
      formPayload.append("opp_details", formData.opponentDetails);
      formPayload.append("case_desp", formData.description);
      formPayload.append("other_desp", formData.otherDescription);
      formPayload.append("remarks", formData.remarks);
      formPayload.append("is_active", "true");

      let response;

      if (formData.status === "New") {
        // 🟢 REGISTER NEW CASE
        const timestamp = new Date()
          .toISOString()
          .replace("T", " ")
          .substring(0, 19);

        formPayload.append("category", formData.category);
        formPayload.append("sub_category", formData.subCategory);
        formPayload.append("lawyer_id", lawyerId);
        formPayload.append("needed_action", "Prepare initial documents");
        formPayload.append("office_use_only", "Handled by A1");
        formPayload.append("created_time", timestamp);
        formPayload.append("modified_time", timestamp);
        formPayload.append("modified_by", "admin");

        if (formData.supportingDocs.length > 0) {
          formData.supportingDocs.forEach((file) =>
            formPayload.append("supporting_docs", file)
          );
        }

        response = await axios.post(
          "https://lawoctor.vercel.app/case_register",
          formPayload,
          { headers: { "Content-Type": "multipart/form-data" } }
        );

        alert("✅ New case registered successfully!");
      } else {
        // 🟠 UPDATE EXISTING CASE
        if (formData.supportingDocs.length > 0) {
          formData.supportingDocs.forEach((file) =>
            formPayload.append("supporting_docs", file)
          );
        }

        response = await axios.put(
          "https://lawoctor.vercel.app/case_update",
          formPayload,
          { headers: { "Content-Type": "multipart/form-data" } }
        );

        alert("✅ Case updated successfully!");
      }

      console.log("API Response:", response.data);
    } catch (error) {
      console.error("❌ Error submitting case:", error);
      alert("Failed to submit case. Check console for details.");
    }
  };

  const fieldOrder = Object.keys(initialFormData);

  const isAfterPresentAddress = (key, index) => {
    const presentAddressIndex = fieldOrder.indexOf("presentAddress");
    return index > presentAddressIndex;
  };

  return (
    <div className="max-w-6xl mx-auto p-8 bg-[#174C98] rounded-lg shadow-lg">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header + Status */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-white text-center flex-1">
            Case Register Form
          </h2>
          <div className="flex gap-6">
            {["New", "Existing"].map((status) => (
                
              <label
                key={status}
                className="text-white flex items-center gap-2"
              >
                <input
                  type="radio"
                  name="status"
                  value={status}
                  checked={formData.status === status}
                  onChange={handleStatusChange}
                  className="accent-white"
                />
                {status}
              </label>
            ))}
          </div>
        </div>

        {/* Category & Subcategory */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-4">
          <div className="flex flex-col">
            <div>
                 <span className="text-red-500 text-xl ">*</span>
            <label className="text-white  ml-2">Category</label>
            </div>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="p-2 rounded bg-white border border-gray-300"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
          <div></div>
          <div className="flex flex-col">
              <div>
                             <span className="text-red-500 text-xl ">*</span>
            <label className="text-white  ml-2">Sub Category</label>
              </div>
            <select
              name="subCategory"
              value={formData.subCategory}
              onChange={handleChange}
              className="p-2 rounded bg-white border border-gray-300"
            >
              {subCategories.map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* All form fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {fieldOrder.map((key, index) => {
            const value = formData[key];
            if (["status", "category", "subCategory"].includes(key)) return null;

            if (textareaFields.includes(key)) {
              return (
                <div key={key} className="flex flex-col md:col-span-3">
                    <div>
                                                 <span className="text-red-500 text-xl ">*</span>
            <label className="text-white mb-1 ml-2">Sub Category</label>
                  <label className="text-white mb-1">
                    {key.replace(/([A-Z])/g, " $1").trim()}
                  </label>
                        </div>

                  {key === "supportingDocs" ? (
                    <input
                      type="file"
                      multiple
                      onChange={handleFileChange}
                      className="mt-2 text-white"
                    />
                  ) : (
                    <textarea
                      name={key}
                      value={value}
                      onChange={handleChange}
                      className={`p-2 rounded bg-white border border-gray-300 resize-none ${
                        isAfterPresentAddress(key, index) ? "h-32" : "h-24"
                      }`}
                      placeholder={`Enter ${key.replace(
                        /([A-Z])/g,
                        " $1"
                      ).trim()}`}
                    />
                  )}
                </div>
              );
            }

            let inputType = "text";
            if (key === "email") inputType = "email";
            if (key === "mobile" || key === "altMobile") inputType = "tel";

            return (
              <div key={key} className="flex flex-col">
              <div>
                  <span className="text-red-500 text-xl ">*</span>      
                <label className="text-white mb-1">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </label>
                </div>
                <input
                  type={inputType}
                  name={key}
                  value={value}
                  onChange={handleChange}
                  className="p-2 rounded bg-white border border-gray-300"
                  placeholder={`Enter ${key.replace(/([A-Z])/g, " $1").trim()}`}
                />
              </div>
            );
          })}
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className="mt-4 bg-white text-[#174C98] font-semibold px-6 py-2 rounded hover:bg-gray-100 transition duration-150"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default CaseRegister;
