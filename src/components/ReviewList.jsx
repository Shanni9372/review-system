import React from "react";

function ReviewList({ reviews }) {
  return (
    <div className="review-box card p-3 shadow">
      <h4>All Reviews</h4>
      {reviews.length === 0 && <p>No reviews yet.</p>}

      {reviews.map((r, index) => (
        <div key={index} className="review-item p-2 mt-2 border rounded">
          <strong>{r.username}</strong>  
          <span className="text-warning">{"★".repeat(r.rating)}</span>

          <p>{r.comment}</p>
          <small className="text-muted">{r.time}</small>
        </div>
      ))}
    </div>
  );
}

export default ReviewList;