import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { motion } from "framer-motion"

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#f3f4f6] text-[#111827] font-sans selection:bg-[#2563eb] selection:text-white p-4 md:p-8 flex flex-col gap-6">
      <Navbar />
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="flex-grow"
      >
        {children}
      </motion.div>
      <Footer />
    </div>
  );
};

export default Layout;
