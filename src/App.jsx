import React from "react";
import Home from "./Pages/Home/Home";
import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Layout/Navbar";
import Footbar from "./Components/Layout/Footbar";
import AboutUs from "./Pages/AboutUs/AboutUs";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
      <Footbar />
    </>
  );
}
