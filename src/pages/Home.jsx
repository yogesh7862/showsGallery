// src/pages/Home.jsx
import React from "react";
import ShowCard from "../Components/ShowCard";

function Home({ search, data }) {
  const filteredData = data.filter((show) => {
    const s = search.toLowerCase();
    return (
      show.name.toLowerCase().includes(s) ||
      show.description.toLowerCase().includes(s) ||
      show.cast.join(" ").toLowerCase().includes(s) ||
      show.genre.join(" ").toLowerCase().includes(s)
    );
  });
  git remote add origin git@github.com:yogesh7862/showsGallery.git
  return (
    <main className="grid">
      {filteredData.map((show) => (
        <ShowCard key={show.id} show={show} />
      ))}
    </main>
  );
}

export default Home;
