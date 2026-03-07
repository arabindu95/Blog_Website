import React from "react";

const Button = ({ children, onClick, type = "button", className = "" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300
      bg-black text-white hover:bg-gray-900
      ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
