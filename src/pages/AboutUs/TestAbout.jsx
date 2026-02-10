import React, { useState } from "react";

export default function TestAbout() {
  const [openAccordion, setOpenAccordion] = useState(null);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <div className="w-full bg-gray-50 text-gray-900">
      {/* About Us Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">About Us</h2>
          <div className="flex flex-col md:flex-row items-center gap-8">
            <img
              src="aboutus1.png"
              alt="About Lawoctor"
              className="w-full md:w-1/2 rounded-2xl shadow-lg"
            />
            <div className="flex-1">
              <h3 className="text-2xl font-semibold mb-4">Who We Are</h3>
              <p className="text-gray-700 leading-relaxed">
                Lawoctor is a company dedicated to providing legal and business
                solutions for clients across industries. We combine technology,
                expertise, and client trust to deliver exceptional results and
                professional support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Area Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">
            Practice Areas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              "Corporate Law",
              "Intellectual Property",
              "Real Estate",
              "Criminal Law",
              "Taxation",
              "Labour Law",
            ].map((area, index) => (
              <div
                key={index}
                className="bg-gray-300 text-gray-500 p-6 rounded-2xl shadow-md cursor-not-allowed opacity-60 select-none"
              >
                <h3 className="text-xl font-semibold mb-3">{area}</h3>
                <p className="text-gray-600">
                  This practice area is currently inactive.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Training</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-100 p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold mb-3">
                Legal Research & Documentation
              </h3>
              <p className="text-gray-700">
                Our experts are trained in drafting, reviewing, and managing
                legal documents effectively. We ensure all documentation adheres
                to compliance and quality standards.
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold mb-3">
                Client Training & Certification
              </h3>
              <p className="text-gray-700">
                I have a lot of training and certification as a client! Client
                related Lorem Ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum has been the industry's
                standard dummy text ever since the 1500s.
              </p>
              <p className="text-gray-700 mt-2">
                It has survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. for the
                rest of the decade.
              </p>
            </div>

            <div className="bg-gray-100 p-6 rounded-2xl shadow-md">
              <h3 className="text-xl font-semibold mb-3">
                Technology and Tools
              </h3>
              <p className="text-gray-700">
                We equip our professionals with the latest tools and software to
                enhance productivity and deliver smarter legal solutions
                efficiently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accordion Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">FAQs</h2>
          {[
            {
              id: "faq1",
              question: "What services does Lawoctor provide?",
              answer:
                "We offer legal documentation, business consulting, and compliance management services.",
            },
            {
              id: "faq2",
              question: "How can I contact Lawoctor?",
              answer:
                "You can reach us via our website contact form or email us at info@lawoctor.com.",
            },
            {
              id: "faq3",
              question: "Do you offer online legal consultations?",
              answer:
                "Yes, our experts provide online consultation through scheduled video sessions.",
            },
            {
              id: "faq4",
              question: "Is my data kept confidential?",
              answer:
                "Absolutely. We maintain the highest standards of client confidentiality and data protection.",
            },
            {
              id: "faq5",
              question: "How do I join as a freelancer?",
              answer:
                "Visit our careers page and apply under the freelancer section. Our HR will reach out shortly.",
            },
          ].map((item) => (
            <div
              key={item.id}
              className="border-b border-gray-300 mb-4 pb-4 cursor-pointer"
            >
              <div
                onClick={() => toggleAccordion(item.id)}
                className="flex justify-between items-center"
              >
                <h3 className="text-lg font-medium">{item.question}</h3>
                <span className="text-2xl">
                  {openAccordion === item.id ? "−" : "+"}
                </span>
              </div>
              {openAccordion === item.id && (
                <p className="mt-3 text-gray-700">{item.answer}</p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
