import { Link } from "react-router-dom";
import { Icons } from "../constants";

const Footer = () => {
    return (
        <footer className="max-w-7xl mx-auto w-full mt-12 bg-white border border-gray-100 rounded-bento p-12 lg:p-16 shadow-bento">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">
                <div className="lg:col-span-4">
                    <Link to="/" className="flex items-center gap-2 group cursor-pointer">
                        <img src="/logo.png" className="w-44 h-full pr-4" alt="logo" />
                    </Link>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-12 sm:gap-4">
                    <div>
                        <h4 className="text-xl font-black text-[#111827] mb-8">Services</h4>
                        <ul className="space-y-4 text-gray-500 font-bold text-base">
                            <li><Link to="/services/return-filing" className="hover:text-[#2563eb] transition-colors cursor-pointer">Return Filing</Link></li>
                            <li><Link to="/services/registrations" className="hover:text-[#2563eb] transition-colors cursor-pointer">GST Registration</Link></li>
                            <li><Link to="/services/accounting" className="hover:text-[#2563eb] transition-colors cursor-pointer">Virtual Accounting</Link></li>
                            <li><Link to="/services/consultancy" className="hover:text-[#2563eb] transition-colors cursor-pointer leading-tight block">Consultancy Services</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xl font-black text-[#111827] mb-8">Company</h4>
                        <ul className="space-y-4 text-gray-500 font-bold text-base">
                            <li><Link to="/about" className="hover:text-[#2563eb] transition-colors cursor-pointer">About Us</Link></li>
                            <li><span className="hover:text-[#2563eb] transition-colors cursor-pointer">Blogs</span></li>
                            <li><span className="hover:text-[#2563eb] transition-colors cursor-pointer">FAQs</span></li>
                            <li><Link to="/contact" className="hover:text-[#2563eb] transition-colors cursor-pointer">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-xl font-black text-[#111827] mb-8">Support</h4>
                        <ul className="space-y-4 text-gray-500 font-bold text-base">
                            <li><span className="hover:text-[#2563eb] transition-colors cursor-pointer">Terms of Use</span></li>
                            <li><span className="hover:text-[#2563eb] transition-colors cursor-pointer">Privacy Policy</span></li>
                            <li><span className="hover:text-[#2563eb] transition-colors cursor-pointer">Payment Policy</span></li>
                            <li><span className="hover:text-[#2563eb] transition-colors cursor-pointer">Help Center</span></li>
                        </ul>
                    </div>
                </div>
            </div>

            <div className="pt-12 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex gap-8 text-sm font-black text-[#111827] italic">
                    <Link to="/about" className="cursor-pointer hover:text-[#2563eb]">Privacy & Terms</Link>
                    <Link to="/contact" className="cursor-pointer hover:text-[#2563eb]">Contact Us</Link>
                </div>

                <p className="text-sm font-bold text-gray-500">© 2026 TaxSafar. All rights reserved.</p>

                <div className="flex gap-6 items-center">
                    <a href="https://wa.me/919784818899" target="_blank" className="hover:scale-x-105 transition-all ease-in"><img src="/whatsapp-icon.png" className="w-6 h-6" /></a>
                    <a href="https://instagram.com/taxsafar.official" target="_blank" className="hover:scale-x-105 transition-all ease-in"><img src="/instagram-icon.png" className="w-6 h-6" /></a>
                    <a href="https://x.com/taxsafar" target="_blank" className="hover:scale-x-105 transition-all ease-in"><img src="/x-icon.png" className="w-6 h-6" /></a>
                    <a href="https://linkedin.com/company/taxsafar" target="_blank" className="hover:scale-x-105 transition-all ease-in"><img src="/linkedin-icon.png" className="w-6 h-6" /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
