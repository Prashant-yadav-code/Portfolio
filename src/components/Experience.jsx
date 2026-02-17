// src/components/Experience.jsx
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Full Stack Developer Intern",
    company: "XYZ Company",
    duration: "Jan 2025 - Jun 2025",
    description: "Worked on full-stack applications with React & Spring Boot.",
  },
  {
    title: "Web Developer Intern",
    company: "ABC Company",
    duration: "Jul 2024 - Dec 2024",
    description: "Built responsive web applications and improved frontend UI/UX.",
  },
];

export default function Experience({ theme = "dark" }) {
  const textColor = theme === "dark" ? "text-white" : "text-black";
  const subTextColor = theme === "dark" ? "text-gray-300" : "text-gray-700";
  const borderColor = theme === "dark" ? "border-gray-700" : "border-gray-300";

  return (
    <section id="experience" className={`min-h-screen px-6 md:px-20 py-20`}>
      <h2 className={`text-3xl font-bold mb-12 ${textColor}`}>Experience</h2>
      <div className="space-y-8">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 * i, duration: 0.6 }}
            className={`p-6 rounded-lg border ${borderColor} hover:shadow-lg transition`}
          >
            <h3 className={`text-xl font-semibold ${textColor}`}>{exp.title}</h3>
            <p className={`text-sm mb-2 ${subTextColor}`}>{exp.company} | {exp.duration}</p>
            <p className={`${subTextColor}`}>{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
