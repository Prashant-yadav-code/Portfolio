// src/components/Navbar.jsx
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiMenu, HiX, HiSun, HiMoon } from "react-icons/hi";

const sections = ["home", "skills", "projects", "experience", "contact"];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

   useEffect(() => {
     const handleScroll = () => {
       setScrolled(window.scrollY > 50);

       sections.forEach((section) => {
         const element = document.getElementById(section);
         if (element) {
           const rect = element.getBoundingClientRect();
           if (rect.top <= 150 && rect.bottom >= 150) {
             setActive(section);
           }
         }
       });
     };

     window.addEventListener("scroll", handleScroll);
     return () => window.removeEventListener("scroll", handleScroll);
   }, []);

  const navTextColor = theme === "dark" ? "text-white" : "text-black";

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled? theme === "dark"? "bg-black/70 backdrop-blur-md shadow-lg": "bg-white/70 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className={`text-xl font-bold tracking-wide ${navTextColor}`}>
          Prashant<span className="text-blue-500">.</span>
        </h1>

        {/* Desktop Menu */}
        <ul className={`hidden md:flex space-x-8 ${navTextColor}`}>
          {sections.map((section) => (
            <li key={section}>
              <a
                href={`#${section}`}
                className={`capitalize transition duration-300 hover:text-blue-400 ${
                  active === section ? "text-blue-500" : ""
                }`}
              >
                {section}
              </a>
            </li>
          ))}
          {/* Theme Toggle Button */}
          <li>
            <button
              onClick={toggleTheme}
              className="ml-4 p-2 rounded-full hover:bg-gray-200/30 transition"
            >
              {theme === "dark" ? <HiSun size={24} /> : <HiMoon size={24} />}
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-gray-200/30 transition"
          >
            {theme === "dark" ? <HiSun size={24} /> : <HiMoon size={24} />}
          </button>

          {/* Hamburger */}
          {menuOpen ? (
            <HiX size={28} onClick={() => setMenuOpen(false)} />
          ) : (
            <HiMenu size={28} onClick={() => setMenuOpen(true)} />
          )}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div
          className={`md:hidden px-6 pb-6 ${
            theme === "dark" ? "bg-black/90 backdrop-blur-md" : "bg-white/90 backdrop-blur-md"
          }`}
        >
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              onClick={() => setMenuOpen(false)}
              className={`block py-2 capitalize hover:text-blue-400 ${navTextColor}`}
            >
              {section}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
