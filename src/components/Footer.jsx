// src/components/Footer.jsx
export default function Footer({ theme = "dark" }) {
  const textColor = theme === "dark" ? "text-gray-400" : "text-gray-600";

  return (
    <footer className={`py-6 text-center ${textColor}`}>
      &copy; {new Date().getFullYear()} Prashant Yadav. All Rights Reserved.
    </footer>
  );
}
