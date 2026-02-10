import React from 'react';
import { FaArrowLeft, FaArrowRight, FaStar, FaRegStar } from 'react-icons/fa';

// Placeholder image asset for the scales of justice
const ScalesOfJusticeImage = 'path/to/your/scales_of_justice_image.png';

// Component for the reusable News Card
const NewsCard = ({ date, title, author, category }) => {
  const dummyText = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining.";

  return (
    <div className="w-full sm:w-1/2 lg:w-full max-w-sm rounded-lg overflow-hidden bg-blue-900 border-2 border-blue-900">
      
      {/* Image and Arrows */}
      <div className="relative">
        {/* Replace with a proper image tag or background image with the correct aspect ratio */}
        <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${ScalesOfJusticeImage})`, backgroundColor: '#3b5998' }}>
          {/* Faux Image Placeholder */}
          <div className="flex items-center justify-center h-full text-white text-3xl font-bold bg-black bg-opacity-30">
            {/*  */}
          </div>
        </div>
        
        {/* Navigation Arrows */}
        <div className="absolute inset-y-0 left-0 flex items-center p-2">
          <button className="bg-black bg-opacity-50 text-white p-2 rounded-full">
            <FaArrowLeft className="w-4 h-4" />
          </button>
        </div>
        <div className="absolute inset-y-0 right-0 flex items-center p-2">
          <button className="bg-black bg-opacity-50 text-white p-2 rounded-full">
            <FaArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* Content */}
      <div className="p-4 pt-10"> 
        {/* Meta Info */}
        <div className="flex justify-between text-gray-400 text-sm mb-4">
          <span>{date}</span>
          <span className="text-white bg-blue-700 rounded-full px-2">0</span> {/* Placeholder for comments count */}
        </div>

        {/* Title and Text */}
        <h3 className="text-xl font-bold text-yellow-400 mb-2">
          {title}
        </h3>
        <p className="text-gray-300 text-sm mb-4">
          {dummyText}
        </p>

        {/* Author and Category */}
        <div className="border-t border-blue-700 pt-4">
          <p className="text-gray-300 text-sm font-semibold mb-1">{author}</p>
          <p className="text-blue-400 text-xs italic">Posted on {category}</p>
        </div>
      </div>
    </div>
  );
};


// Main Component
const LawFirmFullPage = () => {
  // Use a dark blue background matching the image
//   const mainBgColor = 'bg-[#0c317d]'; 

  return (
    <div className={`py-12  min-h-screen text-white font-sans`}>
      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Header */}
        <h2 className="text-2xl md:text-3xl font-bold text-center uppercase tracking-widest mb-10 text-white">
          LATEST NEWS & TESTIMONIALS
        </h2>

        {/* Content Grid (News Cards & Testimonial) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left Section: News Cards */}
          <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
            <NewsCard 
              date="September, 2024"
              title="Pleasure to graduate with execellence"
              author="Gary Jones"
              category="Legal Advice"
            />
            <NewsCard 
              date="September, 2024"
              title="Pleasure to graduate with execellence"
              author="Gary Jones"
              category="Legal Advice"
            />
          </div>

          {/* Right Section: Testimonial */}
          <div className="lg:col-span-1 p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold text-yellow-400 mb-6">
                The Law is hard, but it is the Law.
              </h3>
              
              {/* Stars (3.5 stars) */}
              <div className="flex space-x-1 text-yellow-400 mb-6">
                <FaStar className="w-6 h-6" />
                <FaStar className="w-6 h-6" />
                <FaStar className="w-6 h-6" />
                <FaRegStar className="w-6 h-6 opacity-50" />
                <FaRegStar className="w-6 h-6 opacity-50" />
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-300 text-base mb-10">
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen.
              </p>
            </div>

            {/* Author and Pagination Dots */}
            <div>
              {/* Author Signature */}
              <p className="text-4xl font-cursive text-yellow-400 mb-6 font-semibold" style={{ fontFamily: 'Dancing Script, cursive' }}>
                Noreen
              </p>

              {/* Pagination Dots */}
              <div className="flex space-x-3">
                <div className="w-3 h-3 bg-white rounded-full opacity-50 border border-white"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full border border-yellow-400"></div>
                <div className="w-3 h-3 bg-white rounded-full opacity-50 border border-white"></div>
                <div className="w-3 h-3 bg-white rounded-full opacity-50 border border-white"></div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default LawFirmFullPage;