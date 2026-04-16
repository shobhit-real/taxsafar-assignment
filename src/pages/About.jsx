import { motion } from "framer-motion"
import { Icons } from "../constants";

const AboutPage = () => {
  const coreServices = [
    "Income Tax Return (ITR) Filing",
    "GST Return Filing",
    "Company Registration (Pvt Ltd, LLP, OPC, etc.)",
    "Assessment & Notice Resolution",
    "FSSAI, MSME, Import Export Registration",
    "Virtual Bookkeeping & Accounting",
    "Consultancy & Legal Compliance",
    "Loan & Finance Documentation",
    "Financial Planning & Investment Advisory"
  ];

  return (
    <main className="max-w-7xl mx-auto w-full flex flex-col gap-12 pb-24 px-4">

      <section className="bg-[#f0fdf4] rounded-bento p-12 md:p-24 text-center shadow-bento border border-green-100">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-6xl font-serif font-black text-[#111827] leading-tight"
        >
          About <span className="text-[#2563eb]">TaxSafar</span>
        </motion.h1>
      </section>

      {/* Empowering Section */}
      <div className="bg-white rounded-bento p-12 shadow-bento border border-gray-100 flex flex-col items-center text-center">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#111827] mb-8"> Empowering Compliance, Digitally </h2>
        <p className="text-gray-500 max-w-4xl text-lg leading-relaxed">
          Taxsafar is a fast-growing fintech and consultancy platform offering end-to-end business services — from company registration and return filing to virtual accounting and financial advisory. Built to empower entrepreneurs, professionals, and vendors, we bring simplicity and scale to business compliance across India.
        </p>
      </div>

      {/* Core Services Section */}
      <section className="bg-white rounded-bento p-12 shadow-bento border border-gray-100">
        <h2 className="text-3xl font-serif font-bold text-[#111827] mb-12 text-center underline decoration-[#2563eb] decoration-4 underline-offset-8">Our Core Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreServices.map((service, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-green-500 font-bold">•</span>
              <span className="text-sm font-semibold text-gray-700">{service}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Office */}
        <div className="md:col-span-12 lg:col-span-6 bg-white rounded-bento p-8 shadow-bento border border-gray-100">
          <h3 className="text-xl font-bold text-[#111827] mb-6 flex items-center gap-2">
            Registered Office
          </h3>
          <div className="space-y-2 text-sm text-gray-600 font-medium">
            <p className="text-[#111827] font-bold text-base">Swilesure Private Limited</p>
            <p>SEAT NO-15, GF21 AND GF22, JAIPUR ELECTRIC MARKET,</p>
            <p>NEAR RIDDHI SIDDHI CIRCLE, SHRI HANS MARG,</p>
            <p>JAIPUR, Rajasthan - 302018</p>
            <div className="pt-4 space-y-2">
              <p className="flex items-center gap-2">
                <Icons.Mail className="w-4 h-4 text-[#2563eb]" />
                <span className="text-[#111827]">Email:</span> support@taxsafar.com
              </p>
              <p className="flex items-center gap-2">
                <Icons.Phone className="w-4 h-4 text-[#2563eb]" />
                <span className="text-[#111827]">Phone:</span> +91 97848 18899
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-12 lg:col-span-6 flex flex-col gap-6">
          {/* Mission */}
          <div className="bg-white rounded-bento p-8 shadow-bento border border-gray-100 flex-grow">
            <h3 className="text-xl font-bold text-[#111827] mb-4">Our Mission</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              To make tax compliance and business legalities easier, accessible, and affordable for every Indian citizen — from metro cities to small towns.
            </p>
          </div>
          {/* Vision */}
          <div className="bg-white rounded-bento p-8 shadow-bento border border-gray-100 flex-grow">
            <h3 className="text-xl font-bold text-[#111827] mb-4">Our Vision</h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              To be India’s most trusted fintech platform for business registration, compliance, and digital CA solutions by 2030.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AboutPage;
