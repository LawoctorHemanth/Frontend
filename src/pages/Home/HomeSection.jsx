import React from "react";

import BooksImg from "../../assets/Rectangle 209.png"; // Replace with your actual image paths
import TemplateImg from "../../assets/Rectangle 210.png";
import AudioImg from "../../assets/Group 205.png";
import VideoImg from "../../assets/Group 206.png";

const HomeSection = () => {
  const products = [
    { title: "Books", image: BooksImg },
    { title: "Standard legal templates", image: TemplateImg },
    { title: "Audio files", image: AudioImg },
    { title: "Video files", image: VideoImg },
  ];

  return (
    <div className=" text-white py-16 px-6">
      {/* Our Products */}
      <section className="max-w-6xl  mx-auto mb-16">
        <h2 className="text-center text-xl md:text-2xl font-bold mb-10">Our Products</h2>
        <div className="grid grid-cols-2 rounded bg-white  md:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="text-black p-4 flex flex-col items-center  transition"
            >
              <img src={product.image} alt={product.title} className="w-30 h-30 mb-4 object-contain" />
              <p className="text-center text-sm font-medium">{product.title}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Are */}
      <section className="max-w-4xl mx-auto text-center">
        <h2 className="text-lg md:text-xl font-bold mb-2">WHO WE ARE</h2>
        <hr className="border-gray-400 mb-6" />
        <p className="text-white font-semibold text-md mb-4">
          “Every mountain top is within reach if you just keep climbing.”
        </p>
        <p className="text-white text-sm leading-relaxed">
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's
          standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make
          a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting,
          remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing
          Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions
          of Lorem Ipsum.
        </p>
      </section>
    </div>
  );
};

export default HomeSection;
