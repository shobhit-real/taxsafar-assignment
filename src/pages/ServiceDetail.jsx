import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion"
import { Icons, servicesConfig } from "../constants";
import { useEffect } from "react";

const ServiceDetailPage = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const config = servicesConfig[serviceId || ""];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId, config]);

  if (!config) return (
    <div className="p-24 text-center min-h-[50vh] flex flex-col items-center justify-center gap-6">
      <h2 className="text-3xl font-bold text-[#111827]">Service not found</h2>
      <button 
        onClick={() => navigate('/')}
        className="bg-[#2563eb] text-white font-bold py-3 px-8 rounded-xl"
      >
        Go Back Home
      </button>
    </div>
  );

  return (
    <main className="max-w-7xl mx-auto w-full flex flex-col gap-12 pb-24">

      <section className="bg-[#f3f4f6]/50 rounded-bento p-12 md:p-24 text-center shadow-bento border border-gray-100">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-6xl font-serif font-black text-[#111827] leading-tight"
        >
          {config.title}
        </motion.h1>
        <p className="text-gray-500 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
          {config.description}
        </p>
      </section>

      <section className="px-4">
        <div className="flex items-center gap-4 mb-16 px-12 justify-center text-center">
            <span className="h-px bg-gray-200 flex-grow max-w-[100px]"></span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#111827] italic">How It Works</h2>
            <span className="h-px bg-gray-200 flex-grow max-w-[100px]"></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {config.steps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-10 h-10 bg-[#2563eb] text-white rounded-lg flex items-center justify-center font-bold mb-6 shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-3">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed px-4">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white border border-gray-100 rounded-bento p-8 md:p-12 shadow-bento hover:shadow-xl transition-shadow flex flex-col items-center text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#374151] mb-6">{config.mainSection.title}</h2>
          <p className="text-gray-500 max-w-4xl text-lg mb-8 leading-relaxed">
            {config.mainSection.desc}
          </p>

          <div className="mb-10 text-left w-fit mx-auto">
            <span className="text-blue-700 font-bold block mb-4 text-center">What We Offer:</span>
            <ul className="space-y-4">
              {config.mainSection.list.map((item, si) => (
                <li key={si} className="flex items-center gap-3 text-gray-600">
                  <Icons.CheckCircle2 className="w-5 h-5 text-blue-500" />
                  <span className="font-semibold">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <button className="bg-[#2563eb] text-white font-bold py-4 px-12 rounded-xl hover:opacity-90 transition-all shadow-lg shadow-blue-500/20">
              {config.mainSection.btnText}
            </button>
            <button className="border-2 border-[#2563eb] text-[#2563eb] font-bold py-4 px-12 rounded-xl hover:bg-[#f3f4f6] transition-all">
              Schedule Call
            </button>
          </div>
        </motion.div>
      </section>
    </main>
  );
};

export default ServiceDetailPage;
