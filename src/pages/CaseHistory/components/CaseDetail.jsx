

// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { ArrowLeft, User, Phone, Mail, MapPin, Scale } from "lucide-react";

// // Helper component for displaying a single detail row
// const DetailRow = ({ icon: Icon, label, value }) => (
//   <div className="flex items-start border-b border-gray-100 py-3">
//     <Icon className="w-5 h-5 text-[#0b3c80] mr-3 mt-1 flex-shrink-0" />
//     <div className="flex-1">
//       <p className="font-semibold text-gray-600 text-sm uppercase tracking-wider">{label}</p>
//       <p className="text-gray-800 text-lg font-medium break-words">{value || "N/A"}</p>
//     </div>
//   </div>
// );

// const CaseDetail = () => {
//   // Get the 'id' parameter from the URL (e.g., from /case/2, id is "2")
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [caseData, setCaseData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!id) {
//       setError("No case ID provided.");
//       setLoading(false);
//       return;
//     }

//     const fetchCaseDetail = async () => {
//       try {
//         const response = await fetch("https://lawoctor.vercel.app/case", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             // NOTE: Add the 'Cookie' header ONLY if required for authentication.
//             // Omitted here for general client-side code, but necessary if the API demands it.
//           },
//           // Send case_id as a number
//           body: JSON.stringify({ case_id: Number(id) }),
//         });

//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const result = await response.json();

//         // Assuming the detailed case data is within the 'data' field
//         if (result.data) {
//           setCaseData(result.data);
//         } else {
//           setError(`Case ID ${id} not found.`);
//         }
//       } catch (e) {
//         console.error("Error fetching case details:", e);
//         setError(`Failed to load case details: ${e.message}`);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCaseDetail();
//   }, [id]);

//   if (loading) {
//     return <div className="text-center text-xl text-white mt-20">Loading case details...</div>;
//   }

//   if (error) {
//     return <div className="text-center text-xl text-red-500 mt-20">Error: {error}</div>;
//   }

//   if (!caseData) {
//     return <div className="text-center text-xl text-white mt-20">No case data found.</div>;
//   }

//   // Format date for display
//   const createdDate = caseData.created_time 
//     ? new Date(caseData.created_time).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) 
//     : 'N/A';

//   return (
//     <div className="min-h-screen bg-gray-100 ">
//       <div className=" mx-auto bg-[#174C98] rounded-xl shadow-2xl p-6 sm:p-10">
        
//         {/* Back Button */}
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center text-[#0b3c80] hover:text-blue-700 mb-8 font-medium transition duration-150"
//         >
//           <ArrowLeft size={20} className="mr-2" />
//           Back to Case History
//         </button>

//         {/* Header and Summary */}
//         <div className="pb-6 border-b border-gray-200 mb-6">
//           <span className="bg-blue-100 text-[#0b3c80] text-sm font-semibold px-3 py-1 rounded-full uppercase">
//             {caseData.category}
//           </span>
//           <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-1">
//             {caseData.case_subject}
//           </h1>
//           <p className="text-gray-500">Case ID: <span className="font-mono text-gray-600">{caseData.case_id}</span> | Filed on: <span className="font-medium">{createdDate}</span></p>
//         </div>

//         {/* Case Description */}
//         <section className="mb-8 p-5 bg-gray-50 rounded-lg border border-gray-200">
//             <h2 className="text-xl font-bold text-gray-800 mb-3">Case Description</h2>
//             <p className="text-gray-700 leading-relaxed italic border-l-4 border-[#0b3c80] pl-4">
//                 {caseData.case_desp}
//             </p>
//         </section>

//         {/* Two Column Layout for Details */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
//             {/* Column 1: Client & General Info */}
//             <div>
//                 <h2 className="text-2xl font-bold text-[#0b3c80] mb-4 border-b-2 border-blue-200 pb-2">Client & Subject Details</h2>
//                 <DetailRow icon={User} label="Client Name" value={caseData.client_name} />
//                 <DetailRow icon={User} label="Opponent Details" value={caseData.opp_details} />
//                 <DetailRow icon={Scale} label="Sub-Category" value={caseData.sub_category} />
//                 <DetailRow icon={Phone} label="Primary Mobile" value={caseData.mobile_number} />
//                 <DetailRow icon={Phone} label="Alternate Mobile" value={caseData.alternate_mobile_number} />
//                 <DetailRow icon={Mail} label="Email ID" value={caseData.email_id} />
//             </div>

//             {/* Column 2: Jurisdiction & Addresses */}
//             <div>
//                 <h2 className="text-2xl font-bold text-[#0b3c80] mb-4 border-b-2 border-blue-200 pb-2">Jurisdiction & Location</h2>
//                 <DetailRow icon={MapPin} label="State" value={caseData.j_state} />
//                 <DetailRow icon={MapPin} label="District" value={caseData.j_district} />
//                 <DetailRow icon={Scale} label="Court" value={caseData.j_court} />
//                 <DetailRow icon={MapPin} label="Present Address" value={caseData.present_address} />
//                 <DetailRow icon={MapPin} label="Permanent Address" value={caseData.permanent_address} />
//                 <DetailRow icon={Scale} label="Lawyer ID" value={caseData.lawyer_id} />
//             </div>
//         </div>

//         {/* Additional Notes Section */}
//         <div className="mt-8 border-t pt-6">
//             <h2 className="text-xl font-bold text-gray-800 mb-3">Office/Internal Notes</h2>
//             <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
//                 <div className="p-3 bg-red-50 rounded-lg">
//                     <p className="font-semibold text-sm text-red-700">Needed Action</p>
//                     <p className="text-gray-700">{caseData.needed_action || 'None Specified'}</p>
//                 </div>
//                 <div className="p-3 bg-yellow-50 rounded-lg">
//                     <p className="font-semibold text-sm text-yellow-700">Remarks</p>
//                     <p className="text-gray-700">{caseData.remarks || 'No remarks.'}</p>
//                 </div>
//                 <div className="p-3 bg-blue-50 rounded-lg">
//                     <p className="font-semibold text-sm text-blue-700">Office Use Only</p>
//                     <p className="text-gray-700">{caseData.office_use_only || 'N/A'}</p>
//                 </div>
//             </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CaseDetail;






// import React, { useState, useEffect } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { ArrowLeft, User, Phone, Mail, MapPin, Scale } from "lucide-react";

// // Helper component for displaying a single detail row
// const DetailRow = ({ icon: Icon, label, value }) => (
//   // Text is white, border is light blue for contrast
//   <div className="flex items-start border-b border-blue-800 py-3">
//     <Icon className="w-5 h-5 text-white mr-3 mt-1 flex-shrink-0" />
//     <div className="flex-1">
//       <p className="font-semibold text-blue-300 text-sm uppercase tracking-wider">{label}</p>
//       <p className="text-white text-lg font-medium break-words">{value || "N/A"}</p>
//     </div>
//   </div>
// );

// const CaseDetail = () => {
//   // Get the 'id' parameter from the URL (e.g., from /case/2, id is "2")
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [caseData, setCaseData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!id) {
//       setError("No case ID provided.");
//       setLoading(false);
//       return;
//     }

//     const fetchCaseDetail = async () => {
//       try {
//         const response = await fetch("https://lawoctor.vercel.app/case", {
//           method: "POST",
//           headers: {
//             "Content-Type": "application/json",
//             // NOTE: Add the 'Cookie' header ONLY if required for authentication.
//           },
//           // Send case_id as a number
//           body: JSON.stringify({ case_id: Number(id) }),
//         });

//         if (!response.ok) {
//           throw new Error(`HTTP error! Status: ${response.status}`);
//         }

//         const result = await response.json();

//         // Assuming the detailed case data is within the 'data' field
//         if (result.data) {
//           setCaseData(result.data);
//         } else {
//           setError(`Case ID ${id} not found.`);
//         }
//       } catch (e) {
//         console.error("Error fetching case details:", e);
//         setError(`Failed to load case details: ${e.message}`);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCaseDetail();
//   }, [id]);

//   if (loading) {
//     // Text is white
//     return <div className="text-center text-xl text-white mt-20">Loading case details...</div>;
//   }

//   if (error) {
//     // Text is red, but still visible on a dark background
//     return <div className="text-center text-xl text-red-400 mt-20">Error: {error}</div>;
//   }

//   if (!caseData) {
//     // Text is white
//     return <div className="text-center text-xl text-white mt-20">No case data found.</div>;
//   }

//   // Format date for display
//   const createdDate = caseData.created_time 
//     ? new Date(caseData.created_time).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) 
//     : 'N/A';

//   return (
//     // Changed overall background to a dark gray
//     <div className="min-h-screen ">
//       {/* Main card background is now the deep blue */}
//       <div className=" mx-auto bg-[#174C98] rounded-xl  p-6 sm:p-10">
        
//         <button
//           onClick={() => navigate(-1)}
//           className="flex items-center text-white hover:text-blue-200 mb-8 font-medium transition duration-150"
//         >
//           <ArrowLeft size={20} className="mr-2" />
//           Back to Case History
//         </button>

//         <div className="pb-6 border-b border-blue-700 mb-6">


//           <button className="bg-white text-black text-ls  font-semibold px-10 py-2 rounded ">
//             {caseData.category}
//           </button>

//         <div className="text-white mt-10">Name : {caseData.client_name}</div>
//         <div className="text-white mt-10">Start Date : {caseData.created_time}</div>
        
//         <div className="text-white mt-10">Start Date : {caseData.present_address}</div>
        
//         <div className="text-white mt-10">
//           <h2 className="text-xl font-bold text-white mb-3">Case Description</h2>
                
//                 <div className="text-black leading-relaxed italic bg-white rounded pl-4">
//                     {caseData.case_desp}
//                 </div>
//         </div>

// <div className="text-white mt-10">
//   Additional Information from Clients
//   <div className="text-white mt-10">Aadhar Card</div>
//   <button className="bg-white text-black w-1/3  font-semibold px-10 py-2 rounded mt-4">View</button>
// </div>
// <div className="text-white mt-10">
  
//   <div className="mt-4">Pan Card</div>
//   <button className="bg-white text-black w-1/3 font-semibold px-10 py-2 rounded mt-4">View</button>
// </div>

//         </div>
     

       
        
//       </div>
//     </div>
//   );
// };

// export default CaseDetail;


import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, User, Phone, Mail, MapPin, Scale } from "lucide-react";

// Helper component for displaying a single detail row
const DetailRow = ({ icon: Icon, label, value }) => (
  // Text is white, border is light blue for contrast
  <div className="flex items-start border-b border-blue-800 py-3">
    <Icon className="w-5 h-5 text-white mr-3 mt-1 flex-shrink-0" />
    <div className="flex-1">
      <p className="font-semibold text-blue-300 text-sm uppercase tracking-wider">{label}</p>
      <p className="text-white text-lg font-medium break-words">{value || "N/A"}</p>
    </div>
  </div>
);

// --- NEW COMPONENT FOR PROGRESS TRACKER ---
/**
 * Renders the step-by-step progress tracker based on the image provided.
 * @param {object} props
 * @param {string} props.currentStep The name of the current active step (e.g., 'Trail', 'Argument').
 * @returns {JSX.Element}
 */
const CaseProgressTracker = ({ currentStep }) => {
    // Define the steps and their state logic
    const steps = [
        { name: "Filling", status: "completed" },
        { name: "Saman", status: "completed" },
        { name: "Trail", status: "in-progress" },
        { name: "Arguement", status: "pending" }, // Note: Corrected typo from image (Argument)
        { name: "Interm Order", status: "pending" },
        { name: "Final Order", status: "final" },
    ];

    // Function to determine the color of the status circle and the connecting line
    const getStatusColor = (step, index) => {
        const stepNames = steps.map(s => s.name);
        const currentIndex = stepNames.indexOf(currentStep);
        const stepIndex = steps.findIndex(s => s.name === step.name);

        if (step.name === "Final Order") {
            // Final step is red regardless of status unless it's completed
            return 'bg-red-500'; 
        } else if (stepIndex < currentIndex) {
            // Completed steps (Green dot)
            return 'bg-green-500'; 
        } else if (stepIndex === currentIndex) {
            // Current step (Blue dot)
            return 'bg-blue-500';
        } else {
            // Pending steps (Blue dot, but we'll use a lighter blue for distinction if possible, or just the main blue)
            return 'bg-blue-400';
        }
    };

    // Determine the step to highlight as current, using the progress from caseData
    const activeStep = steps.find(step => step.name === currentStep) ? currentStep : "Filling";
    
    return (
      <div >  <h2 className="text-lg font-bold text-white mt-5">Steps Completed</h2>
        <div className="bg-white rounded-xl shadow-lg p-6 mt-5">
          
            <div className="relative">
                {/* Vertical Line Connector - The line should extend to connect all but the last step */}
                <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-gray-300"></div>

                {steps.map((step, index) => {
                    // Determine if the line segment *before* this step should be a different color (e.g., green for completed)
                    const isStepCompleted = steps.map(s => s.name).indexOf(step.name) < steps.map(s => s.name).indexOf(activeStep);
                    const isLastStep = index === steps.length - 1;

                    return (
                        <div key={step.name} className="flex items-center mb-4 last:mb-0 relative">
                            {/* Color for the dot */}
                            <div className={`w-8 h-8 rounded-full z-10 flex items-center justify-center 
                                ${getStatusColor(step, index)} 
                                ${step.name === activeStep ? 'shadow-lg shadow-blue-500/50' : ''} 
                                flex-shrink-0`}>
                                {/* You could add a checkmark icon here for completed steps */}
                            </div>
                            {/* Line segment for completed steps (to cover the gray line) */}
                            {isStepCompleted && !isLastStep && (
                                <div className="absolute left-3.5 top-0 bottom-0 w-0.5 bg-green-500 z-0" 
                                    style={{ height: index === 0 ? '50%' : '100%', top: index === 0 ? '50%' : '0%' }}>
                                </div>
                            )}

                            {/* Step Text */}
                            <p className={`ml-4 text-lg font-medium ${step.name === activeStep ? 'text-blue-700 font-bold' : 'text-gray-700'}`}>
                                {step.name}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
        </div>
    );
};
// --- END OF NEW COMPONENT ---


const CaseDetail = () => {
  // Get the 'id' parameter from the URL (e.g., from /case/2, id is "2")
  const { id } = useParams();
  const navigate = useNavigate();
  const [caseData, setCaseData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) {
      setError("No case ID provided.");
      setLoading(false);
      return;
    }

    const fetchCaseDetail = async () => {
      try {
        // NOTE: The URL and body structure are assumed from the original code.
        const response = await fetch("https://lawoctor.vercel.app/case", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            // NOTE: Add the 'Cookie' header ONLY if required for authentication.
          },
          // Send case_id as a number
          body: JSON.stringify({ case_id: Number(id) }),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }

        const result = await response.json();

        // Assuming the detailed case data is within the 'data' field
        if (result.data) {
          setCaseData(result.data);
        } else {
          setError(`Case ID ${id} not found.`);
        }
      } catch (e) {
        console.error("Error fetching case details:", e);
        setError(`Failed to load case details: ${e.message}`);
      } finally {
        setLoading(false);
      }
    };

    // Mock data for demonstration and testing purposes, you should remove this 
    // and rely on your API call once it's fully implemented and returning 
    // a 'current_step' field.
    if (id === '2') {
        setTimeout(() => {
             setCaseData({
                case_id: 2,
                category: "CIVIL SUIT",
                client_name: "Ramesh Kumar",
                created_time: "2023-10-26T10:00:00.000Z",
                present_address: "123 Main St, New Delhi, India",
                case_desp: "Dispute over property boundary lines and inheritance rights. Requires complex documentation review and multiple court hearings.",
                // *** ADDED A FIELD TO CONTROL THE PROGRESS TRACKER ***
                current_step: "Trail" // This value will determine the progress
             });
             setLoading(false);
        }, 500);
        return; 
    }

    fetchCaseDetail();
  }, [id]);

  if (loading) {
    // Text is white
    return <div className="text-center text-xl text-white mt-20">Loading case details...</div>;
  }

  if (error) {
    // Text is red, but still visible on a dark background
    return <div className="text-center text-xl text-red-400 mt-20">Error: {error}</div>;
  }

  if (!caseData) {
    // Text is white
    return <div className="text-center text-xl text-white mt-20">No case data found.</div>;
  }

  // Format date for display
  const createdDate = caseData.created_time 
    ? new Date(caseData.created_time).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) 
    : 'N/A';

  return (
    // Changed overall background to a dark gray
    <div className="min-h-screen ">
      {/* Main card background is now the deep blue */}
      <div className="mx-auto bg-[#174C98] rounded-xl p-6 sm:p-10">
        
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-white hover:text-blue-200 mb-8 font-medium transition duration-150"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Case History
        </button>

        <div className="pb-6 border-b border-blue-700 mb-6">
            <button className="bg-white text-black text-ls font-semibold px-10 py-2 rounded">
              {caseData.category}
            </button>

            <div className="text-white mt-10">Name : {caseData.client_name}</div>
            <div className="text-white mt-4">Start Date : {createdDate}</div> 
            {/* Using formatted date for better display */}
            <div className="text-white mt-4">Address : {caseData.present_address}</div>
        </div>

      
        <div className="text-white mt-10">
            <h2 className="text-xl font-bold text-white mb-3">Case Description</h2>
            <div className="text-black leading-relaxed italic bg-white rounded p-4">
              {caseData.case_desp}
            </div>
        </div>

        <div className="text-white mt-10">
          <h2 className="text-xl font-bold text-white mb-3">Additional Information from Clients</h2>
          
          <div className="mt-4">Aadhar Card</div>
          <button className="bg-white text-black w-full sm:w-1/3 font-semibold px-10 py-2 rounded mt-2 hover:bg-gray-200 transition">View</button>
          
          <div className="mt-4">Pan Card</div>
          <button className="bg-white text-black w-full sm:w-1/3 font-semibold px-10 py-2 rounded mt-2 hover:bg-gray-200 transition">View</button>
        </div>
        
        <CaseProgressTracker currentStep={caseData.current_step || "Filling"} />
       
        
      </div>
    </div>
  );
};

export default CaseDetail;