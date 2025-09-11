// src/pages/ShowDetail.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

function ShowDetail({ data }) {
  const { id } = useParams();
  const show = data.find((item) => item.id === id);

  if (!show) {
    return <p style={{ textAlign: "center" }}>❌ Show not found</p>;
  }

  return (
    <div className="detail">
      <img src={show.img_url} alt={show.name} />
      <h2>{show.name}</h2>
      <p><strong>Rating:</strong> {show.rating}</p>
      <p><strong>Description:</strong> {show.description}</p>
      <p><strong>Cast:</strong> {show.cast.join(", ")}</p>
      <p><strong>Genres:</strong> {show.genre.join(", ")}</p>
      <a href={show.watch_url} target="_blank" rel="noreferrer">▶ Watch Now</a>
      <br /><br />
      <Link to="/">⬅ Back to Home</Link>
    </div>
  );
}

export default ShowDetail;
