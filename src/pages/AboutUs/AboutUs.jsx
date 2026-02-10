import React, { useState } from "react";

const AboutUs = () => {
//   const [openIndex, setOpenIndex] = useState(null);

//   const toggleAccordion = (index) => {
//     setOpenIndex(openIndex === index ? null : index);
//   };

  const [openAccordion, setOpenAccordion] = useState(null);
  
    const toggleAccordion = (id) => {
      setOpenAccordion(openAccordion === id ? null : id);
    };

  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <div
        className="relative h-[70vh] bg-cover bg-center flex flex-col justify-center items-center text-white"
        style={{ backgroundImage: "url('src/assets/mkr.png')" }}
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-wide">HELLO</h2>
        <p className="text-xl md:text-3xl mt-2 font-semibold">
          EVERY CLIENT MATTERS
        </p>

        {/* <div className="absolute bottom-10 flex flex-col items-center">
          <div className="flex gap-6 text-center">
            <div className="w-12 h-12 flex items-center justify-center rounded-full border-4 border-white font-bold">
              2
            </div>
            <div className="w-12 h-12 flex items-center justify-center rounded-full border-4 border-white font-bold">
              1
            </div>
            <div className="w-12 h-12 flex items-center justify-center rounded-full border-4 border-white font-bold">
              3
            </div>
          </div>
          <button className="mt-3 text-sm text-yellow-400 hover:underline">
            View all certificates
          </button>
        </div> */}
        
        {/* ✅ Single Image Instead of 2-1-3 Circles */}
        {/* <div className="absolute bottom-10 flex flex-col items-center">
          <img
            src="src\assets\213 image.jpeg"
            alt="Certificates"
            className="w-24 h-24 object-contain mb-3"
          />
          <button className="text-sm text-yellow-400 hover:underline">
            View all certificates
          </button>
        </div> */}
      
      </div>

      <section className="bg-blue-900 text-white py-6">
        <div className="bottom-10 flex flex-col items-center">
          <img
            src="src\assets\image 2.png"
            alt="Certificates"
            className="object-contain mb-3"
            style={{width: "28%"}}
          />
          <button className="text-sm text-yellow-400 hover:underline">
            View all certificates
          </button>
        </div>
      </section>

      {/* TRAINING SECTION */}
      {/* <section className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-10">
            {[1, 2].map((item) => (
              <div key={item}>
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 flex items-center justify-center border border-yellow-400 rounded mr-3">
                    {item}
                  </div>
                  <h3 className="text-lg font-semibold text-yellow-400">
                    I have a lot of training and certification as a lawyer!
                  </h3>
                </div>
                <p className="text-sm leading-6 mb-4">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </p>
                <p className="text-sm leading-6">
                  It has survived not only five centuries, but also the leap into
                  electronic typesetting, remaining essentially unchanged.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section> */}

      {/* TRAINING SECTION */}
      <section className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-6">

            {/* <div className="bottom-10 flex flex-col items-center">
                <img
                    src="src\assets\213 image.jpeg"
                    alt="Certificates"
                    className="w-24 h-24 object-contain mb-3"
                />
                <button className="text-sm text-yellow-400 hover:underline">
                    View all certificates
                </button>
            </div> */}

          <div className="grid md:grid-cols-2 gap-10">
            {/* FIRST CARD */}
            <div>
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 flex items-center justify-center border border-yellow-400 rounded mr-3">
                  1
                </div>
                <h3 className="text-lg font-semibold text-yellow-400">
                  I have a lot of training and certification as a lawyer!
                </h3>
              </div>
              <p className="text-sm leading-6 mb-4">
                Lorem Ipsum is simply dummy text of the printing and
                typesetting industry. Lorem Ipsum has been the industry's
                standard dummy text ever since the 1500s.
              </p>
              <p className="text-sm leading-6">
                It has survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged.
              </p>
            </div>

            {/* ✅ SECOND CARD - UPDATED CONTENT */}
            <div>
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 flex items-center justify-center border border-yellow-400 rounded mr-3">
                  2
                </div>
                <h3 className="text-lg font-semibold text-yellow-400">
                  I have a lot of training and certification as a client!
                </h3>
              </div>
              <p className="text-sm leading-6 mb-4">
                Client related Lorem Ipsum is simply dummy text of the printing
                and typesetting industry. Lorem Ipsum has been the industry's
                standard dummy text ever since the 1500s.
              </p>
              <p className="text-sm leading-6">
                It has survived not only five centuries, but also the leap into
                electronic typesetting, remaining essentially unchanged. for the
                rest of the decade.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="bg-blue-800 py-16 text-white">
        <h2 className="text-center text-2xl font-bold mb-10">MY PRACTICE AREAS</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 container mx-auto px-6">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className={`rounded-lg p-8 text-center ${
                i % 2 === 0 ? "bg-yellow-500" : "bg-gray-300"
              } opacity-60 cursor-not-allowed pointer-events-none`}
            >
              <div className="text-4xl mb-2">✖</div>
              <p className="text-sm font-medium">
                Claritas est etiam processus dynamicus, qui sequitur mutationem
                consuetudium lectorum.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TIMELINE & ACCORDION */}
      <section className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10">
          {/* LEFT IMAGE + FAQ */}
          <div>
            <img
              src="src\assets\HD-wallpaper-law-law-and-order-lawyer.jpg"
              alt="Intellectual Property"
              className="rounded-lg mb-6"
            />
            {/* <h3 className="text-lg font-semibold mb-3">How can we help you?</h3>
            <p className="text-sm mb-4">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry.
            </p> */}

            {/* Accordion */}

            {/* {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="border border-gray-400 rounded mb-2 py-3 px-4"
              >
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleAccordion(i)}
                >
                  <span>How can we help you?</span>
                  <span className="text-lg font-bold">
                    {openIndex === i ? "−" : "+"}
                  </span>
                </div>
                {openIndex === i && (
                  <p className="text-sm mt-3 text-gray-200">
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text ever since the 1500s.
                  </p>
                )}
              </div>
            ))} */}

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
                <p className="mt-3 text-gray-200">{item.answer}</p>
              )}
            </div>
          ))}
            
          </div>

          {/* RIGHT TIMELINE */}
          <div>
            {[...Array(5)].map((_, i) => (
              <div key={i} className="mb-6">
                <span className="text-yellow-400 font-bold">2020, OPENING</span>
                <p className="text-sm mt-2">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE SECTION */}
      <section className="bg-blue-800 text-white py-10 px-6 text-center">
        <blockquote className="italic text-lg mb-4">
          “Every mountain top is within reach if you just keep climbing.”
        </blockquote>
        <p className="text-sm max-w-4xl mx-auto">
          Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text ever
          since the 1500s.
        </p>
      </section>
    </div>
  );
};

export default AboutUs;
