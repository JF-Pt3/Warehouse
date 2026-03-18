
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Categoria from "./pages/Categoria";
import Equipamento from "./pages/Equipamento";

export default function App(){
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categoria/:tipo" element={<Categoria />} />
        <Route path="/equipamento/:id" element={<Equipamento />} />
      </Routes>
    </Router>
  );
}
