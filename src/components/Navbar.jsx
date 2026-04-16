import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Icons, services } from "../constants";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <nav className="max-w-7xl mx-auto w-full flex justify-between items-center bg-white border border-gray-200 rounded-full px-8 py-3 shadow-bento relative">

      <Link to="/" className="flex items-center gap-2 group cursor-pointer">
        <img src="/logo.png" className="w-28 h-full pr-4" alt="logo" />
      </Link>

      <ul className="hidden lg:flex gap-10 list-none font-bold text-sm text-[#111827] items-center">
        <li><Link to="/" className="hover:text-[#2563eb] cursor-pointer transition-colors">Home</Link></li>
        <li 
          className="relative group h-full py-2 flex items-center cursor-pointer hover:text-[#2563eb] transition-colors"
          onMouseEnter={() => setServicesDropdownOpen(true)}
          onMouseLeave={() => setServicesDropdownOpen(false)}
        >
          <span className="flex items-center gap-1">
            Services <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </span>
          
          <AnimatePresence>
            {servicesDropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-3xl border border-gray-100 shadow-2xl p-4 grid grid-cols-1 gap-1 z-50"
              >
                {services.map((s) => (
                  <Link
                    key={s.id}
                    to={s.id === 'return-filing' ? '/services/return-filing' : `/services/${s.id}`}
                    onClick={() => setServicesDropdownOpen(false)}
                    className="flex items-center gap-3 p-3 rounded-2xl hover:bg-[#f3f4f6] transition-colors group/item"
                  >
                    <div className="p-2 bg-[#f3f4f6] rounded-lg text-[#2563eb] group-hover/item:bg-[#2563eb] group-hover/item:text-white transition-colors">
                      {s.icon}
                    </div>
                    <div>
                      <div className="font-bold text-sm text-[#111827]">{s.title}</div>
                      <div className="text-[10px] text-gray-400 font-medium">Professional Solutions</div>
                    </div>
                  </Link>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </li>
        <li><Link to="/about" className="hover:text-[#2563eb] cursor-pointer transition-colors">About Us</Link></li>
        <li><Link to="/contact" className="hover:text-[#2563eb] cursor-pointer transition-colors">Contact</Link></li>
      </ul>

      <div className="flex items-center gap-6">
        <button className="hidden sm:block text-sm font-bold text-[#111827] hover:text-[#2563eb] transition-colors">Login</button>
        <button className="hidden sm:block text-sm font-bold text-[#111827] hover:text-[#2563eb] transition-colors">Register Now</button>
        <button className="bg-[#52c41a] text-white text-xs font-bold py-2.5 px-6 rounded-full hover:opacity-90 transition-all shadow-lg shadow-green-500/20">
          Partner login
        </button>
        <button className="lg:hidden text-[#111827]" onClick={() => setMobileMenuOpen(true)}>
          <Icons.Menu className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-4 z-[100] bg-white rounded-[32px] p-8 lg:hidden shadow-2xl border border-gray-100 flex flex-col overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-10">
               <div className="flex items-end">
                <span className="text-2xl font-black text-[#2563eb] tracking-tighter leading-none">TAX</span>
                <span className="text-xl font-bold text-[#111827] leading-none pb-0.5">safar</span>
              </div>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-gray-100 rounded-full text-[#111827]">
                <Icons.X className="w-6 h-6" />
              </button>
            </div>
            <div className="flex flex-col gap-6 text-xl font-bold text-gray-400">
              <Link to="/" className="text-[#111827]" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              
              <div className="flex flex-col gap-3">
                <span className="text-xs uppercase tracking-widest font-black text-[#2563eb]">Our Services</span>
                {services.map((s) => (
                  <Link 
                    key={s.id} 
                    to={s.id === 'return-filing' ? '/services/return-filing' : `/services/${s.id}`}
                    className="text-[#111827] text-lg pl-2 border-l-2 border-[#f3f4f6]" 
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {s.title}
                  </Link>
                ))}
              </div>

              <Link to="/about" onClick={() => setMobileMenuOpen(false)}>About Us</Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            </div>
            <div className="mt-8 flex flex-col gap-4">
              <button className="text-[#111827] font-bold py-2">Login</button>
              <button className="text-[#111827] font-bold py-2">Register Now</button>
              <button className="bg-[#52c41a] text-white py-4 rounded-2xl font-bold shadow-xl shadow-green-500/20">Partner login</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
