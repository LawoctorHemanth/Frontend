import React, { useEffect, useState } from "react";
import { Search, PhoneCall, Video } from "lucide-react";

const CalltoLawyer = () => {
  const [lawyers, setLawyers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://lawoctor.vercel.app/lawyer_call")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((json) => setLawyers(json.data || []))
      .catch((err) => setError(err.message));
  }, []);

  // Filter lawyers based on search term
  const filteredLawyers = lawyers.filter((lawyer) =>
    lawyer.Full_Name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (error)
    return <div className="text-red-500 text-center mt-10">Error: {error}</div>;

  if (!lawyers.length)
    return <div className="text-white text-center mt-10">Loading...</div>;

  return (
    <div className="min-h-screen bg-[#0D4C92] rounded flex flex-col items-center p-6">
      <div className="text-white text-2xl font-bold mb-6">CALL TO LAWYER</div>

      {/* Search Input */}
      <div className="w-full max-w-3xl bg-white rounded-md shadow p-3 flex items-center mb-8">
        <Search className="text-gray-400 mr-3" />
        <input
          type="text"
          placeholder="Search for a lawyer"
          className="w-full outline-none text-gray-700"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Lawyer Cards */}
      <div className="w-full max-w-5xl flex flex-col gap-6">
        {filteredLawyers.length > 0 ? (
          filteredLawyers.map((lawyer, index) => {
            const gender = index % 2 === 0 ? "men" : "women";
            const imgIndex = (index % 100) + 1;
            const profileImg = `https://randomuser.me/api/portraits/${gender}/${imgIndex}.jpg`;

            return (
              <div key={index} className="bg-white rounded-2xl shadow-lg w-full p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Profile */}
                  <div className="flex flex-col items-center md:items-start md:w-40">
                    <div className="border-2 border-green-400 rounded-full p-1">
                      <img
                        src={profileImg}
                        alt={lawyer.Full_Name}
                        className="w-32 h-32 object-cover rounded-full"
                      />
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="w-3 h-3 bg-green-500 rounded-full"></span>
                      <div className="text-sm font-medium text-gray-700">Available</div>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 text-gray-700 flex flex-col justify-between">
                    <div>
                      <div className="text-lg font-semibold text-black mb-2">{lawyer.Full_Name}</div>
                      <div className="text-sm leading-relaxed mb-2">{lawyer.lawyer_desp}</div>
                      <div className="mt-4 space-y-2 text-sm">
                        <div>📍 <span className="font-medium">{lawyer.City}</span></div>
                        <div>💼 {lawyer.lawyer_experience} Years of Experience</div>
                        <div>🌐 {lawyer.languages_known}</div>
                      </div>
                    </div>
                  </div>

                  {/* Rating & Recognition */}
                  <div className="w-full md:w-52 flex flex-col items-center justify-between">
                    <div className="text-center">
                      <div className="text-gray-700 font-medium">Rating</div>
                      <div className="bg-green-100 text-green-700 px-2 py-1 rounded-md inline-block text-sm mt-1">
                        {lawyer.rating} ⭐
                      </div>
                      <div className="text-sm mt-1 text-gray-600">
                        No. of Reviews ({lawyer.no_of_reviews})
                      </div>
                      <div className="mt-3">
                        <div className="font-medium">Recognition</div>
                        <div className="text-4xl mt-1">
                          {lawyer.recognition === "yes" ? "🏅" : "❌"}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Fee + Call Buttons */}
                <div className="w-full flex flex-col md:flex-row md:items-center md:justify-end mt-4 gap-3">
                  <div className="text-green-600 font-semibold text-sm">
                    Rs. <span className="text-gray-800 font-bold">{lawyer.lawyer_fee}</span> / Min
                  </div>
                  <div className="flex gap-3">
                    <button className="flex items-center gap-1 bg-green-600 text-white px-3 py-2 rounded-lg hover:bg-green-700 text-sm">
                      <PhoneCall size={16} /> Audio Call
                    </button>
                    <button className="flex items-center gap-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 text-sm">
                      <Video size={16} /> Video Call
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="text-white text-center mt-10">No lawyers found.</div>
        )}
      </div>
    </div>
  );
};

export default CalltoLawyer;
 