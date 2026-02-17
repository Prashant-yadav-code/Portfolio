// src/components/Projects.jsx
import { motion } from "framer-motion";

const projects = [
  {
    name: "E-commerce App",
    description: "React + Spring Boot full-stack e-commerce app with authentication and cart.",
    link: "https://github.com/prashant/ecommerce",
    demo: "#",
  },
  {
    name: "Expense Tracker",
    description: "Track your expenses with React & Node backend.",
    link: "https://github.com/prashant/expense-tracker",
    demo: "#",
  },
  {
    name: "Portfolio Website",
    description: "My personal portfolio with React, Tailwind, Framer Motion.",
    link: "https://github.com/prashant/portfolio",
    demo: "#",
  },
];

export default function Projects({ theme = "dark" }) {
  const textColor = theme === "dark" ? "text-white" : "text-black";
  const subTextColor = theme === "dark" ? "text-gray-300" : "text-gray-700";
  const borderColor = theme === "dark" ? "border-gray-700" : "border-gray-300";

  return (
    <section id="projects" className={`min-h-screen px-6 md:px-20 py-20`}>
      <h2 className={`text-3xl font-bold mb-12 ${textColor}`}>Projects</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, i) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 * i, duration: 0.6 }}
            className={`p-6 rounded-lg border ${borderColor} hover:scale-105 transition-transform cursor-pointer`}
          >
            <h3 className={`text-xl font-semibold mb-2 ${textColor}`}>{project.name}</h3>
            <p className={`mb-4 ${subTextColor}`}>{project.description}</p>
            <div className="flex space-x-4">
              <a
                href={project.demo}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
              >
                Demo
              </a>
              <a
                href={project.link}
                className="px-4 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-500 hover:text-white transition"
              >
                GitHub
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
