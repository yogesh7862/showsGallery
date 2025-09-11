// src/components/Header.jsx
import React from "react";
import { Link } from "react-router-dom";

function Header({ search, setSearch }) {
  return (
    <header className="header">
      <h1>
        <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>
          🎬 Shows Gallery
        </Link>
      </h1>
      <input
        type="text"
        placeholder="Search shows..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </header>
  );
}

export default Header;
