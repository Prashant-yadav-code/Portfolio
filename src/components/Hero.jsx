// src/components/Hero.jsx
import { motion } from "framer-motion";
import { useTypewriter, Cursor } from "react-simple-typewriter";
import pic from "../assets/pic.png"
import PrashantYadavResume from "../assets/PrashantYadavResume.pdf"

export default function Hero({ theme }) {
  const [text] = useTypewriter({
    words: ["Full Stack Developer", "React • Spring Boot • Scalable Apps"],
    loop: 0,
    delaySpeed: 2000,
  });

  const textColor = theme === "dark" ? "text-gray-300" : "text-gray-800";

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col md:flex-row items-start md:items-center px-6 md:px-20 py-10 md:py-0 space-y-10 md:space-y-0 md:space-x-16"
    >
      {/* Left Column: Hero Intro */}
      <div className="mt-20 md:w-1/2 flex flex-col justify-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold mb-4 text-white"
        >
         <span className={`${theme === "dark" ? "text-white" : "text-black"}`}> Hi, I’m </span> <span className="text-blue-500">Prashant Yadav</span>
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className={`text-2xl md:text-4xl mb-6 ${textColor}`}
        >
          <span>{text}</span>
          <Cursor cursorColor="#0ea5e9" />
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex space-x-4"
        >
          <a
            href="#projects"
            className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
          >
            View Projects
          </a>
          <a
            href={PrashantYadavResume}
            download={PrashantYadavResume}
            className="px-6 py-3 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition"
          >
            Download Resume
          </a>
        </motion.div>
      </div>

      {/* Right Column: About Content */}
      <div className="md:w-1/2 flex flex-col justify-center">
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className={`p-6 rounded-lg shadow-lg ${theme === "dark" ? "bg-black/70 text-gray-300" : "bg-white/70 text-gray-800"}`}
        >
          <img
            src={pic} // replace with your image
            alt="Prashant Yadav"
            className="w-48 h-48 rounded-full border-4 border-blue-500 object-cover"
          />
          <h2 className={`text-3xl font-bold mb-4 ${theme === "dark" ? "text-white" : "text-black"}`}>
            About Me
          </h2>
          <p className="text-lg leading-relaxed">
            Hi, I’m Prashant Yadav, a Full Stack Developer building scalable web applications using React and Spring Boot. I enjoy crafting clean, modern UIs and robust backend systems. My goal is to deliver seamless user experiences and efficient solutions.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
