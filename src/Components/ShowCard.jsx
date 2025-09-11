// src/components/ShowCard.jsx
import React from "react";
import { Link } from "react-router-dom";

function ShowCard({ show }) {
  return (
    <div className="card">
      <img src={show.img_url} alt={show.name} />
      <h2>{show.name}</h2>
      <p><strong>Rating:</strong> {show.rating}</p>
      <p>{show.genre.join(", ")}</p>
      <Link to={`/show/${show.id}`}>View Details</Link>
    </div>
  );
}

export default ShowCard;
