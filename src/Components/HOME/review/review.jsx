import React from "react";
import "./review.css";

const Reviews = ({ items }) => {
  const { name, location, comment, rating } = items;

  return (
    <div className="review-card">
      <div className="review-rate">
        {"★".repeat(rating)}
        {"☆".repeat(5 - rating)}
      </div>

      <p className="review-comment">"{comment}"</p>

      <div className="client-info">
        <h4>{name}</h4>
        <span>{location}</span>
      </div>
    </div>
  );
};

export default Reviews;