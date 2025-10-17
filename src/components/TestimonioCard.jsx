import React from "react";

const TestimonioCard = ({ texto, autor }) => {
  return (
    <div className="card">
      <p>"{texto}"</p>
      <h4>- {autor}</h4>
    </div>
  );
};

export default TestimonioCard;
