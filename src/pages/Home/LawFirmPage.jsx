import React, { useState } from 'react';
// Assuming react-icons are installed: npm install react-icons
import { FaAngleRight, FaPlus, FaMinus } from 'react-icons/fa';

const LawFirmPage = () => {
  // --- Data for Left Column ---
  const historyMenu = [
    { label: 'FAQs', link: '#' },
    { label: 'CLIENTS', link: '#' },
    { label: 'CONTACT US', link: '#' },
    { label: 'TESTIMONIALS', link: '#' },
  ];

  const historyEntries = [
    {
      year: '-2023 | OPENING',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularized in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum',
    },
    {
      year: '-2020 | OPENING',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularized in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum',
    },
    {
      year: '-2016 | OPENING',
      text: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularized in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum',
    },
  ];

  // --- Data for Right Column ---
  const serviceItems = [
    { label: 'Serious car crash' },
    { label: 'Brain Injury' },
    { label: 'Truck Accidents' },
    { label: 'Sexual Abuse' },
  ];

  const accordionItems = [
    {
      title: 'How we can help you ?',
      content: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.',
    },
    { title: 'How we can help you ?', content: 'Content for second item...' },
    { title: 'How we can help you ?', content: 'Content for third item...' },
    { title: 'How we can help you ?', content: 'Content for fourth item...' },
    { title: 'How we can help you ?', content: 'Content for fifth item...' },
  ];

  // --- Accordion Component (Internal Helper) ---
  const Accordion = ({ title, content, defaultOpen = false }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
      <div className="border-b border-gray-700">
        <button
          className="flex justify-between items-center w-full py-4 text-left font-bold text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span>{title}</span>
          <span className="text-amber-500 text-sm">
            {isOpen ? <FaMinus /> : <FaPlus />}
          </span>
        </button>
        {isOpen && (
          <div className="pb-4 text-gray-300 text-sm leading-relaxed">
            <p>{content}</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-[#0d2850] min-h-screen text-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
        {/* ==================================== */}
        {/* ========== LEFT COLUMN (OUR HISTORY) */}
        {/* ==================================== */}
        <div className="flex-1">
          <h2 className="text-gray-400 uppercase font-medium mb-6">OUR HISTORY</h2>
          
          {/* Man's Image */}
          <div className="mb-8">
            {/* Replace with your actual image path */}
            <img 
              src="https://via.placeholder.com/400x400/0d2850/FFFFFF?text=Man+Image" 
              alt="Professional Man" 
              className="w-full h-auto object-cover" 
            />
          </div>

          {/* Side Menu */}
          <nav className="flex flex-col mb-10">
            {historyMenu.map((item) => (
              <a 
                key={item.label} 
                href={item.link} 
                className="flex justify-between items-center py-2 border-b border-gray-700 font-bold hover:text-amber-500 transition-colors"
              >
                {item.label} <FaAngleRight className="text-amber-500" />
              </a>
            ))}
          </nav>

          {/* History Timeline/Content */}
          <div>
            {historyEntries.map((entry, index) => (
              <div key={index} className="mb-8">
                <h3 className="text-gray-400 text-lg font-bold mb-2">{entry.year}</h3>
                <p className="text-sm leading-relaxed">{entry.text}</p>
              </div>
            ))}
          </div>
        </div>

     
        <div className="flex-1">
          <h2 className="text-gray-400 uppercase font-medium mb-6">HOW WE CAN HELP YOU :</h2>

          <div className="flex flex-col sm:flex-row gap-6 mb-10">
            {/* Services List */}
            <div className="flex-1">
              {serviceItems.map((service, index) => (
                <div 
                  key={index} 
                  className="flex justify-between items-center bg-[#0c203b] py-4 px-5 mb-4 font-semibold cursor-pointer hover:bg-[#1a3c6b] transition-colors"
                >
                  {service.label} <FaAngleRight className="text-amber-500" />
                </div>
              ))}
            </div>
            
            {/* Woman's Image */}
            <div className="sm:w-2/5 lg:w-1/2"> {/* Adjust width responsively */}
              {/* Replace with your actual image path */}
              <img 
                src="https://via.placeholder.com/300x500/0d2850/FFFFFF?text=Woman+Image" 
                alt="Professional Woman" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
          
          {/* Accordion Section */}
          <div>
            {accordionItems.map((item, index) => (
              <Accordion 
                key={index} 
                title={item.title} 
                content={item.content} 
                defaultOpen={index === 0} // First item open by default
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LawFirmPage;