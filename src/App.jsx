import React from "react";
import Home from "./Pages/Home/Home";
import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Layout/Navbar";
import Footbar from "./Components/Layout/Footbar";
import AboutUs from "./Pages/AboutUs/AboutUs";
import Products from "./Pages/Products/Products";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
      <Footbar />
    </>
  );
}
