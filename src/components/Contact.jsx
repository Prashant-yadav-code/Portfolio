import { motion } from "framer-motion";
import { useRef } from "react";
import emailjs from "@emailjs/browser";
import {toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;


export default function Contact({ theme = "dark" }) {

  const form = useRef();

  const textColor = theme === "dark" ? "text-white" : "text-black";
  const borderColor = theme === "dark" ? "border-gray-700" : "border-gray-300";

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        SERVICE_ID,    // Replace with your service ID
        TEMPLATE_ID,    // Replace with your template ID
        form.current,
        PUBLIC_KEY    // Replace with your public key
      )
      .then(
        () => {
          toast.success("Message sent successfully!");

          form.current.reset(); // Clear form after send
        },
        (error) => {
          toast.error("Failed to send message.");

          console.error(error);
        }
      );
  };

  return (
    <section id="contact" className={`min-h-screen px-6 md:px-20 py-20`}>
      <h2 className={`text-3xl font-bold mb-12 ${textColor}`}>Contact Me</h2>

      <motion.form
        ref={form}
        onSubmit={sendEmail}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-xl mx-auto flex flex-col space-y-4"
      >
        <input
          type="text"
          name="user_name"
          placeholder="Name"
          className={`p-3 rounded border ${borderColor} ${textColor} bg-transparent`}
          required
        />
        <input
          type="email"
          name="user_email"
          placeholder="Email"
          className={`p-3 rounded border ${borderColor} ${textColor} bg-transparent`}
          required
        />
        <textarea
          name="message"
          placeholder="Message"
          rows={5}
          className={`p-3 rounded border ${borderColor} ${textColor} bg-transparent`}
          required
        ></textarea>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition"
        >
          Send Message
        </button>
      </motion.form>
    </section>
  );
}
