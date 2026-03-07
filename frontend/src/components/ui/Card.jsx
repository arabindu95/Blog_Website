import React from "react";

const Card = ({ children, className = "" }) => {
  return (
    <div className={`bg-gray-100  shadow-xl rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
