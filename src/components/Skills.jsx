// src/components/Skills.jsx
import { motion } from "framer-motion";
import { FaReact, FaJava, FaHtml5, FaCss3Alt, FaJs, FaNode } from "react-icons/fa";

const skills = [
  { name: "React", icon: <FaReact size={40} className="text-blue-400" /> },
  { name: "Java", icon: <FaJava size={40} className="text-red-600" /> },
  { name: "HTML5", icon: <FaHtml5 size={40} className="text-orange-500" /> },
  { name: "CSS3", icon: <FaCss3Alt size={40} className="text-blue-500" /> },
  { name: "JavaScript", icon: <FaJs size={40} className="text-yellow-400" /> },
  { name: "Node.js", icon: <FaNode size={40} className="text-green-500" /> },
];

export default function Skills({ theme = "dark" }) {
  const textColor = theme === "dark" ? "text-white" : "text-black";

  return (
    <section
      id="skills"
      className={`min-h-screen flex flex-col justify-center items-center px-6 md:px-20 py-20`}
    >
      <h2 className={`text-3xl font-bold mb-12 ${textColor}`}>Skills</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 * index, duration: 0.6 }}
            className={`flex flex-col items-center justify-center p-6 rounded-lg border ${
              theme === "dark" ? "border-gray-700" : "border-gray-300"
            } hover:scale-105 transition-transform cursor-pointer`}
          >
            {skill.icon}
            <p className={`mt-2 text-lg font-semibold ${textColor}`}>{skill.name}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
