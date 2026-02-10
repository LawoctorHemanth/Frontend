// src/components/ComingSoon.jsx
import React from "react";

const ComingSoon = ({ pageName }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen text-center bg-gray-50">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Coming Soon!</h1>
      <p className="text-xl text-gray-600">
        The <span className="font-semibold">{pageName}</span> page is under development.
      </p>
    </div>
  );
};

export default ComingSoon;
