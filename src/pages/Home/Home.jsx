
import React, { useState, useEffect } from "react";
import { ArrowRight, PhoneCall, Video } from "lucide-react";

import Property from "../../assets/property-day.png";
import A from "../../assets/family law.jpg";
import HomeSection from "./HomeSection";
import LawFirmPage from "./LawFirmPage";
import LawFirmFullPage from "./LawFirmFullPage";

const Home = () => {
  const [topLawyers, setTopLawyers] = useState([]);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch("https://lawoctor.vercel.app/lawyer_call")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
        return res.json();
      })
      .then((json) => {
        setTopLawyers((json.data || []).slice(0, 3)); // Limit 3 lawyers
      })
      .catch((err) => setError(err.message));
  }, []);
  useEffect(() => {
    if (topLawyers.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % topLawyers.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [topLawyers]);

  return (
    <div className="w-full bg-[#174C98] ">
      {/* Hero Section */}
      <section
        className="relative bg-[#174C98] w-full bg-center h-[80vh] flex items-center"
        style={{ backgroundImage: `url(${Property})` }}
      >
        <div className="absolute inset-0 bg-[#144D94]/30"></div>
        <div className="relative z-10 text-white px-6 md:px-20 max-w-6xl w-full">
          <div className="text-3xl md:text-5xl font-bold leading-snug mb-4">
            Expert Legal Solutions for your Needs
          </div>
          <p className="text-lg mb-6">Trustworthy and Experienced Lawyers</p>
          <div className="flex gap-4 mb-6">
            <button className="bg-white text-[#144D94] px-6 py-2 rounded-md font-medium hover:bg-gray-200 transition">
              Get Started
            </button>
          </div>
          <div className="flex justify-end">
            <button className="bg-[#958E7C] text-[#174C98] border border-white px-6 py-2 rounded-md flex items-center gap-2 hover:bg-[#958E7C] transition cursor-pointer">
              REQUEST A FREE CONSULTATION <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-10 md:py-14 shadow-md">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 text-center divide-x divide-gray-200">
          <div>
            <h2 className="text-2xl font-bold text-[#144D94]">1700+</h2>
            <p className="text-gray-600">Trusted Clients</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#144D94]">₹1800</h2>
            <p className="text-gray-600">Avg. Fee</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#144D94]">98%</h2>
            <p className="text-gray-600">Successful Cases</p>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-[#144D94]">10,600</h2>
            <p className="text-gray-600">Personal Cases</p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-[#144D94] text-white py-14">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">OUR SERVICES</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {["Civil Law", "Criminal Law", "Corporate Law"].map((service, index) => (
              <div key={index}>
                <img src={A} alt={service} className="mx-auto w-24 mb-4" />
                <h3 className="font-semibold text-lg">{service}</h3>
                <div>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos consectetur et aut nihil porro animi ullam, obcaecati blanditiis cumque excepturi, temporibus autem error reiciendis ad. Amet, dolore odit? Ullam, porro?
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Lawyers Section */}
      <section className="bg-[#174C98] rounded px-4">
        <div className="max-w-5xl rounded mx-auto relative">
          {error && <div className="text-red-500 text-center">{error}</div>}
          {topLawyers.length === 0 && !error && (
            <div className="text-gray-700 text-center">Loading Top Lawyers...</div>
          )}

          {/* Carousel */}
          <div className="overflow-hidden rounded">
            <div
              className="flex transition-transform rounded duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {topLawyers.map((lawyer, index) => {
                const gender = index % 2 === 0 ? "men" : "women";
                const imgIndex = (index % 100) + 1;
                const profileImg = `https://randomuser.me/api/portraits/${gender}/${imgIndex}.jpg`;

                return (
                  <div
                    key={index}
                    className="bg-white rounded shadow-lg w-full flex-shrink-0 p-6"
                    style={{ minWidth: "100%" }}
                  >
                    {/* Profile + Info + Rating + Fee buttons */}
                    <div className="flex flex-col md:flex-row gap-6">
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
              })}
            </div>
          </div>

          {/* Dots */}
          <div className="flex justify-center mt-4 gap-2">
            {topLawyers.map((_, index) => (
              <div
                key={index}
                className={`w-3 h-3 rounded-full transition-all ${
                  currentIndex === index ? "bg-blue-600" : "bg-gray-400"
                }`}
              ></div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-[#174C98] rounded px-4">
<div>
    <HomeSection/>
</div>
<div>
    <LawFirmPage/>
</div>
<div>
    <LawFirmFullPage/>
</div>
      </section>
    </div>
  );
};

export default Home;
