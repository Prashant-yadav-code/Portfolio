// src/App.jsx
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { ToastContainer} from "react-toastify";

function App() {
  const [theme, setTheme] = useState("dark"); // default dark theme

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <div
      className={`${
        theme === "dark" ? "bg-black text-white" : "bg-white text-black"
      } font-sans transition-colors duration-500`}
    >
      {/* Navbar with theme toggle */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Hero Section */}
      <Hero theme={theme} />

    
      <Skills theme={theme} />

      {/* Projects Section */}
      <Projects theme={theme} />

      {/* Experience / Education Section */}
      <Experience theme={theme} />

      {/* Contact Section */}
      <Contact theme={theme} />

      {/* Footer */}
      <Footer theme={theme} />

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default App;
