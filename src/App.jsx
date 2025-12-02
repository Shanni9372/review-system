import React, { useState, useEffect } from "react";
import ReviewForm from "./components/ReviewForm";
import ReviewList from "./components/ReviewList";
import "./App.css";

function App() {
  const [reviews, setReviews] = useState([]);

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("reviews")) || [];
    setReviews(saved);
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("reviews", JSON.stringify(reviews));
  }, [reviews]);

  const addReview = (review) => {
    setReviews([review, ...reviews]);
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">⭐ Review System</h2>
      <div className="row">
        <div className="col-md-5">
          <ReviewForm addReview={addReview} />
        </div>
        <div className="col-md-7">
          <ReviewList reviews={reviews} />
        </div>
      </div>
    </div>
  );
}

export default App;