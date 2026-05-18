import { Routes, Route, useLocation } from "react-router-dom";
import React, { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import DataFlowCanvas from "./components/DataFlowCanvas";
import Footer from "./components/Footer"

import Home from "./pages/Home";
import Tech from "./pages/Tech";
import Investors from "./pages/Investors";
import Demo from "./pages/Demo";
import Experience from "./pages/Experience";
import Form from "./pages/Form";
import Success from "./pages/Success";
import InvestorForm from "./pages/InvestorForm";
import PitchDeck from "./pages/PitchDeck";
import About from "./pages/About";

export default function App() {

  const location = useLocation();

  useEffect(() => {
    document.body.className = "";

    if (location.pathname === "/tech") document.body.classList.add("tech");
    else if (location.pathname === "/investors") document.body.classList.add("investors");
    else if (location.pathname === "/demo") document.body.classList.add("demo");
    else document.body.classList.add("home");

  }, [location.pathname]);

  // 🔵 QUI METTI QUESTO:
  const [showHud, setShowHud] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const height = document.body.scrollHeight - window.innerHeight;

      if (scrollY > height - 30) {
        setShowHud(true);
      } else {
        setShowHud(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>

      <DataFlowCanvas />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tech" element={<Tech />} />
        <Route path="/investors" element={<Investors />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/form" element={<Form />} />
        <Route path="/success" element={<Success />} />
        <Route path="/investorform" element={<InvestorForm />} />
        <Route path="/pitchdeck" element={<PitchDeck />} />
        <Route path="/about" element={<About />} />
      </Routes>

      <Footer className={showHud ? "footer active" : "footer"} />

    </>
  );
}