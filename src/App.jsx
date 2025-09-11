// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SeriesData from "./SeriesData.json";
import Header from "./Components/Header";
import Home from "./pages/Home";
import ShowDetail from "./pages/ShowDetail";
import "./index.css";

function App() {
  const [search, setSearch] = useState("");

  return (
    <Router>
      <Header search={search} setSearch={setSearch} />
      <Routes>
        <Route path="/" element={<Home search={search} data={SeriesData} />} />
        <Route path="/show/:id" element={<ShowDetail data={SeriesData} />} />
      </Routes>
      <footer className="footer">
        <p>© 2025 Shows Gallery. All rights reserved.</p>
      </footer>
    </Router>
  );
}

export default App;
