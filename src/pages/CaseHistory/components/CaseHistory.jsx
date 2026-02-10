
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Search, Filter } from "lucide-react";

// const CaseHistory = () => {
//   const navigate = useNavigate();
//   const [cases, setCases] = useState([]);
//   const [search, setSearch] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [loading, setLoading] = useState(true);

//   const categories = ["All", "Family", "Real-estate", "Credit Card"];

//   const session = JSON.parse(sessionStorage.getItem("user"));
//   const clientId = session?.user_id; 

//   useEffect(() => {
//   const fetchCases = async () => {
//     try {
//       const response = await fetch("https://lawoctor.vercel.app/case_log", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ client_id: clientId }),
//       });

//       const data = await response.json();
//       setCases(Array.isArray(data) ? data : data.data || []); 
//     } catch (error) {
//       console.error("Error fetching cases:", error);
//       setCases([]); 
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchCases();
// }, [clientId]);

//   const displayedCases = (cases || []).filter((caseItem) => {
//   const matchesCategory =
//     selectedCategory === "All" || caseItem.category === selectedCategory;

//   const name = caseItem.name || ""; 
//   const title = caseItem.title || ""; 

//   const matchesSearch =
//     name.toLowerCase().includes(search.toLowerCase()) ||
//     title.toLowerCase().includes(search.toLowerCase());

//   return matchesCategory && matchesSearch;
// });


//   if (loading) {
//     return <div className="text-center text-white mt-10">Loading cases...</div>;
//   }

//   return (
//     <div className="min-h-screen bg-[#0b3c80] rounded text-white px-6 py-8">
//       <h1 className="text-center text-lg font-semibold mb-6">CASE HISTORY</h1>

//       <div className="flex justify-center mb-6">
//         <div className="relative bg-white rounded w-full max-w-3xl">
//           <input
//             type="text"
//             placeholder="Search for a case"
//             className="w-full py-3 pl-5 pr-10 rounded-lg text-gray-900 outline-none"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <Search className="absolute right-3 top-3 text-gray-500" />
//         </div>
//       </div>

//       <div className="flex flex-wrap justify-center gap-3 mb-8">
//         {categories.map((category, index) => (
//           <button
//             key={index}
//             onClick={() => setSelectedCategory(category)}
//             className={`px-5 py-2 rounded-md font-medium ${
//               selectedCategory === category
//                 ? "bg-[#0b3c80] border border-white text-white hover:bg-white hover:text-blue-700"
//                 : "bg-white text-blue-700"
//             }`}
//           >
//             {category}
//           </button>
//         ))}
//         <button className="flex items-center gap-2  text-blue-700 bg-white border border-white px-4 py-2 rounded-md hover:bg-white hover:text-blue-700">
//           <Filter size={16} /> Filter
//         </button>
//       </div>

//       <div className="space-y-8">
//         {displayedCases.length === 0 ? (
//           <p className="text-center text-white">No cases found</p>
//         ) : (
//           displayedCases.map((caseItem) => (
//             <div
//               key={caseItem.id}
//               className="bg-white text-gray-800 rounded-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center shadow-md gap-4"
//             >
//               <div className="flex-1">
//                 <span className="bg-blue-900 text-white text-sm px-3 py-1 rounded-md inline-block mb-3">
//                   {caseItem.category}
//                 </span>
//                 <p className="text-sm text-gray-700 mb-4">{caseItem.case_desp}</p>

//                 {/* <div className="mb-2 text-sm font-medium text-blue-800">
//                   Case Progress
//                 </div>
//                 <div className="w-full bg-gray-300 rounded-full h-5 mb-2">
//                   <div
//                     className="bg-green-500 h-5 rounded-full text-center text-white text-xs font-bold"
//                     style={{ width: `${caseItem.progress}%` }}
//                   >
//                     {caseItem.progress}%
//                   </div>
//                 </div> */}
//             <div className="mb-2 text-sm font-medium text-blue-800">
//   Case Progress
// </div>
// <div className="w-60 bg-gray-300 rounded-full h-5 mb-2"> 
//   <div
//     className="bg-green-500 h-5 rounded-full text-center text-white text-xs font-bold"
//     style={{ width: `60%` }} // fixed 60%
//   >
//     60%
//   </div>
// </div>


//               </div>

//               <div className="flex flex-col items-center gap-3">
//                 <img
//                   src={caseItem.image || "https://cdn-icons-png.flaticon.com/512/4206/4206276.png"}
//                   alt="case"
//                   className="w-28 h-28 rounded-lg border border-gray-200 object-cover"
//                 />
//                 <p className="text-sm font-medium text-gray-600">{caseItem.startDate}</p>
//                 <button
//                   onClick={() => navigate(`/case/${caseItem.id}`)}
//                   className="bg-[#0b3c80] text-white px-6 py-2 rounded-md hover:bg-blue-800"
//                 >
//                   View
//                 </button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default CaseHistory;


// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Search, Filter } from "lucide-react";

// const CaseHistory = () => {
//   const navigate = useNavigate();
//   const [cases, setCases] = useState([]);
//   const [search, setSearch] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [loading, setLoading] = useState(true);

//   const categories = ["All", "Family", "Real-estate", "Credit Card"];

//   const session = JSON.parse(sessionStorage.getItem("user"));
//   const clientId = session?.user_id; 

//   useEffect(() => {
//   const fetchCases = async () => {
//     try {
//       const response = await fetch("https://lawoctor.vercel.app/case_log", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ client_id: clientId }),
//       });

//       const data = await response.json();
//       setCases(Array.isArray(data) ? data : data.data || []); 
//     } catch (error) {
//       console.error("Error fetching cases:", error);
//       setCases([]); 
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchCases();
// }, [clientId]);

//   const displayedCases = (cases || []).filter((caseItem) => {
//   const matchesCategory =
//     selectedCategory === "All" || caseItem.category === selectedCategory;

//   const name = caseItem.name || ""; 
//   const title = caseItem.title || ""; 

//   const matchesSearch =
//     name.toLowerCase().includes(search.toLowerCase()) ||
//     title.toLowerCase().includes(search.toLowerCase());

//   return matchesCategory && matchesSearch;
// });


//   if (loading) {
//     return <div className="text-center text-white mt-10">Loading cases...</div>;
//   }

//   return (
//     <div className="min-h-screen bg-[#0b3c80] rounded text-white px-6 py-8">
//       <h1 className="text-center text-lg font-semibold mb-6">CASE HISTORY</h1>

//       <div className="flex justify-center mb-6">
//         <div className="relative bg-white rounded w-full max-w-3xl">
//           <input
//             type="text"
//             placeholder="Search for a case"
//             className="w-full py-3 pl-5 pr-10 rounded-lg text-gray-900 outline-none"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <Search className="absolute right-3 top-3 text-gray-500" />
//         </div>
//       </div>

//       <div className="flex flex-wrap justify-center gap-3 mb-8">
//         {categories.map((category, index) => (
//           <button
//             key={index}
//             onClick={() => setSelectedCategory(category)}
//             className={`px-5 py-2 rounded-md font-medium ${
//               selectedCategory === category
//                 ? "bg-[#0b3c80] border border-white text-white hover:bg-white hover:text-blue-700"
//                 : "bg-white text-blue-700"
//             }`}
//           >
//             {category}
//           </button>
//         ))}
//         <button className="flex items-center gap-2  text-blue-700 bg-white border border-white px-4 py-2 rounded-md hover:bg-white hover:text-blue-700">
//           <Filter size={16} /> Filter
//         </button>
//       </div>

//       <div className="space-y-8">
//         {displayedCases.length === 0 ? (
//           <p className="text-center text-white">No cases found</p>
//         ) : (
//           displayedCases.map((caseItem) => (
//             <div
//               key={caseItem.id}
//               className="bg-white text-gray-800 rounded-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center shadow-md gap-4"
//             >
//               <div className="flex-1">
//                 <span className="bg-blue-900 text-white text-sm px-3 py-1 rounded-md inline-block mb-3">
//                   {caseItem.category}
//                 </span>
//                 <p className="text-sm text-gray-700 mb-4">{caseItem.case_desp}</p>

//             <div className="mb-2 text-sm font-medium text-blue-800">
//   Case Progress
// </div>
// <div className="w-60 bg-gray-300 rounded-full h-5 mb-2"> 
//   <div
//     className="bg-green-500 h-5 rounded-full text-center text-white text-xs font-bold"
//     style={{ width: `60%` }} // fixed 60%
//   >
//     60%
//   </div>
// </div>


//               </div>

//               <div className="flex flex-col items-center gap-3">
//                 <img
//                   src={caseItem.image || "https://cdn-icons-png.flaticon.com/512/4206/4206276.png"}
//                   alt="case"
//                   className="w-28 h-28 rounded-lg border border-gray-200 object-cover"
//                 />
//                 <p className="text-sm font-medium text-gray-600">{caseItem.startDate}</p>
//                 <button
//                   // This is the key change: navigating to /case/ID
//                   onClick={() => navigate(`/case/${caseItem.id}`)}
//                   className="bg-[#0b3c80] text-white px-6 py-2 rounded-md hover:bg-blue-800"
//                 >
//                   View
//                 </button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default CaseHistory;






// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Search, Filter } from "lucide-react";

// const CaseHistory = () => {
//   const navigate = useNavigate();
//   const [cases, setCases] = useState([]);
//   const [search, setSearch] = useState("");
//   const [selectedCategory, setSelectedCategory] = useState("All");
//   const [loading, setLoading] = useState(true);

//   const categories = ["All", "Family", "Real-estate", "Credit Card"];

//   const session = JSON.parse(sessionStorage.getItem("user"));
//   const clientId = session?.user_id; 

//   useEffect(() => {
//   const fetchCases = async () => {
//     try {
//       const response = await fetch("https://lawoctor.vercel.app/case_log", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ client_id: clientId }),
//       });

//       const data = await response.json();
//       setCases(Array.isArray(data) ? data : data.data || []); 
//     } catch (error) {
//       console.error("Error fetching cases:", error);
//       setCases([]); 
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchCases();
// }, [clientId]);

//   const displayedCases = (cases || []).filter((caseItem) => {
//   const matchesCategory =
//     selectedCategory === "All" || caseItem.category === selectedCategory;

//   const name = caseItem.name || ""; 
//   const title = caseItem.title || ""; 

//   const matchesSearch =
//     name.toLowerCase().includes(search.toLowerCase()) ||
//     title.toLowerCase().includes(search.toLowerCase());

//   return matchesCategory && matchesSearch;
// });


//   if (loading) {
//     return <div className="text-center text-white mt-10">Loading cases...</div>;
//   }

//   return (
//     <div className="min-h-screen bg-[#0b3c80] rounded text-white px-6 py-8">
//       <h1 className="text-center text-lg font-semibold mb-6">CASE HISTORY</h1>

//       <div className="flex justify-center mb-6">
//         <div className="relative bg-white rounded w-full max-w-3xl">
//           <input
//             type="text"
//             placeholder="Search for a case"
//             className="w-full py-3 pl-5 pr-10 rounded-lg text-gray-900 outline-none"
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//           />
//           <Search className="absolute right-3 top-3 text-gray-500" />
//         </div>
//       </div>

//       <div className="flex flex-wrap justify-center gap-3 mb-8">
//         {categories.map((category, index) => (
//           <button
//             key={index}
//             onClick={() => setSelectedCategory(category)}
//             className={`px-5 py-2 rounded-md font-medium ${
//               selectedCategory === category
//                 ? "bg-[#0b3c80] border border-white text-white hover:bg-white hover:text-blue-700"
//                 : "bg-white text-blue-700"
//             }`}
//           >
//             {category}
//           </button>
//         ))}
//         <button className="flex items-center gap-2  text-blue-700 bg-white border border-white px-4 py-2 rounded-md hover:bg-white hover:text-blue-700">
//           <Filter size={16} /> Filter
//         </button>
//       </div>

//       <div className="space-y-8">
//         {displayedCases.length === 0 ? (
//           <p className="text-center text-white">No cases found</p>
//         ) : (
//           displayedCases.map((caseItem) => (
//             <div
//               key={caseItem.id}
//               className="bg-white text-gray-800 rounded-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center shadow-md gap-4"
//             >
//               <div className="flex-1">
//                 <span className="bg-blue-900 text-white text-sm px-3 py-1 rounded-md inline-block mb-3">
//                   {caseItem.category}
//                 </span>
//                 <p className="text-sm text-gray-700 mb-4">{caseItem.case_desp}</p>

//             <div className="mb-2 text-sm font-medium text-blue-800">
//   Case Progress
// </div>
// <div className="w-60 bg-gray-300 rounded-full h-5 mb-2"> 
//   <div
//     className="bg-green-500 h-5 rounded-full text-center text-white text-xs font-bold"
//     style={{ width: `60%` }} // fixed 60%
//   >
//     60%
//   </div>
// </div>


//               </div>

//               <div className="flex flex-col items-center gap-3">
//                 <img
//                   src={caseItem.image || "https://cdn-icons-png.flaticon.com/512/4206/4206276.png"}
//                   alt="case"
//                   className="w-28 h-28 rounded-lg border border-gray-200 object-cover"
//                 />
//                 <p className="text-sm font-medium text-gray-600">{caseItem.startDate}</p>
//                 <button
//                   // This navigates to the detail page, passing the case ID as a URL parameter
//                   onClick={() => navigate(`/case/${caseItem.id}`)}
//                   className="bg-[#0b3c80] text-white px-6 py-2 rounded-md hover:bg-blue-800"
//                 >
//                   View
//                 </button>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default CaseHistory;






import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Filter } from "lucide-react";

const CaseHistory = () => {
  const navigate = useNavigate();
  const [cases, setCases] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  // List of available categories
  const categories = ["All", "Family", "Real-estate", "Credit Card"];

  // Retrieve client ID from session storage
  const session = JSON.parse(sessionStorage.getItem("user"));
  const clientId = session?.user_id;

  // 1. Fetch case logs on component mount
  useEffect(() => {
    const fetchCases = async () => {
      // Prevent fetch if clientId is not available
      if (!clientId) {
        setLoading(false);
        console.error("Client ID not found in session.");
        return;
      }

      try {
        const response = await fetch("https://lawoctor.vercel.app/case_log", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ client_id: clientId }),
        });

        const data = await response.json();
        // Handle API response structure (array or object with a 'data' field)
        setCases(Array.isArray(data) ? data : data.data || []);
      } catch (error) {
        console.error("Error fetching cases:", error);
        setCases([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCases();
  }, [clientId]);

  // 2. Filter and search logic
  const displayedCases = (cases || []).filter((caseItem) => {
    // Category filtering
    const matchesCategory =
      selectedCategory === "All" || caseItem.category === selectedCategory;

    // Search filtering (assuming 'caseItem.case_subject' for title, and a 'name' field if available)
    const name = caseItem.name || "";
    const title = caseItem.case_subject || ""; // Using 'case_subject' from your API example

    const matchesSearch =
      name.toLowerCase().includes(search.toLowerCase()) ||
      title.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return <div className="text-center text-white mt-10">Loading cases...</div>;
  }

  return (
    <div className="min-h-screen bg-[#174C98] rounded text-white px-6 py-8">
      <h1 className="text-center text-3xl font-bold mb-8">CASE HISTORY</h1>

      {/* Search Bar */}
      <div className="flex justify-center mb-6">
        <div className="relative bg-white rounded w-full max-w-3xl">
          <input
            type="text"
            placeholder="Search by case title or name"
            className="w-full py-3 pl-5 pr-10 rounded-lg text-gray-900 outline-none focus:ring-2 focus:ring-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Search className="absolute right-3 top-3 text-gray-500" />
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2 rounded-md font-medium transition duration-150 ease-in-out ${
              selectedCategory === category
                ? "  bg-[#0b3c80] border border-white text-white hover:bg-white hover:text-[#0b3c80]"
                : "bg-white text-[#0b3c80] border-2 border-white shadow-lg"
            }`}
          >
            {category}
          </button>
        ))}
        {/* The dedicated Filter button is redundant with category buttons, but kept as per your original code for visual consistency */}
        <button className="flex items-center gap-2 text-[#0b3c80] bg-white border border-white px-4 py-2 rounded-md cursor-default">
          <Filter size={16} /> Filter
        </button>
      </div>

      {/* Case List */}
      <div className="space-y-6 max-w-4xl mx-auto">
        {displayedCases.length === 0 ? (
          <p className="text-center text-lg text-white font-light mt-10">
            No cases found for the current search and filter.
          </p>
        ) : (
          displayedCases.map((caseItem) => (
            <div
              key={caseItem.case_id} // Use a unique ID from the data
              className="bg-white text-gray-800 rounded-xl p-6 flex flex-col lg:flex-row justify-between items-start shadow-xl gap-6 hover:shadow-2xl transition duration-300"
            >
              <div className="flex-1">
                {/* Category Tag */}
                <span className="bg-blue-900 text-white text-xs px-3 py-1 rounded-full inline-block mb-3 uppercase font-semibold">
                  {caseItem.category || "General"}
                </span>
                
                {/* Title/Subject */}
                <h2 className="text-xl font-bold text-gray-900 mb-2">
                    {caseItem.case_subject || "Case Title Not Available"}
                </h2>
                
                {/* Description Snippet */}
                <p className="text-sm text-gray-700 mb-4 line-clamp-2">
                  {caseItem.case_desp || "No description provided."}
                </p>

                {/* Fixed Progress Bar (Placeholder) */}
                <div className="mb-2 text-sm font-medium text-blue-800">
                  Case Progress
                </div>
                <div className="w-full max-w-xs bg-gray-300 rounded-full h-5">
                  <div
                    className="bg-green-500 h-5 rounded-full text-center text-white text-xs font-bold flex items-center justify-end pr-2"
                    style={{ width: `60%` }}
                  >
                    60%
                  </div>
                </div>
              </div>

              {/* Action/Detail Area */}
              <div className="flex flex-col items-center gap-3 w-full lg:w-auto">
                <img
                  src={caseItem.image || "https://www.google.com/imgres?q=court%20case%20images&imgurl=https%3A%2F%2Fwww.shutterstock.com%2Fimage-photo%2Flaw-theme-gavel-mallet-judge-600nw-2482775329.jpg&imgrefurl=https%3A%2F%2Fwww.dgmindia.in%2F%3Fy%3D35735522021970&docid=Elw732DqHjJWWM&tbnid=h9FKxxplih1cbM&vet=12ahUKEwjKyrDW18SSAxV3SmwGHW9DAJIQnPAOegQIaxAB..i&w=600&h=337&hcb=2&ved=2ahUKEwjKyrDW18SSAxV3SmwGHW9DAJIQnPAOegQIaxAB"}
                  alt="case icon"
                  className="w-20 h-20 rounded-lg border-2 border-gray-200 object-cover"
                />
                <p className="text-sm font-medium text-gray-600">
                    {caseItem.created_time ? new Date(caseItem.created_time).toLocaleDateString() : 'Date N/A'}
                </p>
                
                {/* View Button - Navigates to the Case Detail page */}
                <button
                  onClick={() => navigate(`/case/${caseItem.case_id}`)}
                  className="bg-[#0b3c80] text-white px-6 py-2 rounded-lg hover:bg-blue-800 transition duration-150 w-full"
                >
                  View
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CaseHistory;