import React, { useState } from "react";

function ReviewForm({ addReview }) {
  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);

  const handleStarClick = (value) => {
    setRating(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !comment || rating === 0) {
      alert("Please fill all fields and choose rating!");
      return;
    }

    const newReview = {
      username,
      comment,
      rating,
      time: new Date().toLocaleString()
    };

    addReview(newReview);

    setUsername("");
    setComment("");
    setRating(0);
  };

  return (
    <form className="card p-3 shadow" onSubmit={handleSubmit}>
      <h4>Add Review</h4>

      <label className="mt-3">Username</label>
      <input
        type="text"
        className="form-control"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <label className="mt-3">Comment</label>
      <textarea
        className="form-control"
        rows="3"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      ></textarea>

      <label className="mt-3">Rating</label>
      <div className="star-container">
        {[1, 2, 3, 4, 5].map((num) => (
          <span
            key={num}
            className={`star ${rating >= num ? "selected" : ""}`}
            onClick={() => handleStarClick(num)}
          >
            ★
          </span>
        ))}
      </div>

      <button className="btn btn-primary mt-3 w-100">Submit Review</button>
    </form>
  );
}

export default ReviewForm;