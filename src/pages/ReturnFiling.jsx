import { motion } from "framer-motion"
import { Icons } from "../constants";
import { useEffect } from "react";

const ReturnFilingPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filingSteps = [
    {
      num: "01",
      title: "Create Account",
      desc: "Fill Up Basic Details To Create An Account."
    },
    {
      num: "02",
      title: "Find Relevant Service.",
      desc: "Upload All Your documents, Income Details And Make Payment."
    },
    {
      num: "03",
      title: "Get contacted By Team.",
      desc: "Our team Will Reach Out you Within 1-48 Hours."
    },
    {
      num: "04",
      title: "Find Filed Documents.",
      desc: "You Can get All Your Documents By Login Your Account Or Via Mail."
    }
  ];

  const filingCategories = [
    {
      title: "Income Tax Return (ITR) Filing",
      desc: "We simplify ITR filing for salaried individuals, freelancers, business owners, and investors. Ensure timely tax compliance, maximize refunds, and avoid penalties.",
      steps: [
        "Create an account",
        "Upload PAN, income details, Form 16, etc.",
        "Pay the filing fee",
        "Our expert CA will review and file your return",
        "Get your ITR copy by email or dashboard"
      ],
      btnText: "File ITR Now"
    },
    {
      title: "GST Return Filing",
      desc: "Monthly or quarterly GST returns are crucial for compliance. We handle GSTR-1, GSTR-3B, and reconciliation tasks with precision.",
      steps: [
        "Register/Login",
        "Submit your purchase & sales data",
        "Make payment",
        "We file your GST returns on time",
        "Get confirmation and filing proof"
      ],
      btnText: "File GST Now"
    },
    {
      title: "TDS Return Filing",
      desc: "Whether it's salary, interest, rent, or contractor payments — we ensure timely TDS filing and Form 16/26Q generation.",
      steps: [
        "Share TAN, challan & deduction details",
        "Upload documents",
        "We prepare and file returns",
        "Get acknowledgment and forms on email"
      ],
      btnText: "Get Help with TDS"
    },
    {
      title: "FSSAI Compliance Filing",
      desc: "Food businesses must stay compliant with FSSAI norms. We manage renewals, updates, and annual returns efficiently.",
      steps: [
        "Upload your license and FBO details",
        "Our team checks and initiates compliance",
        "Track filing progress on dashboard",
        "Receive final documents & compliance report"
      ],
      btnText: "File FSSAI Returns"
    }
  ];

  return (
    <main className="max-w-7xl mx-auto w-full flex flex-col gap-12 pb-24">
      <section className="bg-[#f0f9f4] rounded-bento p-12 md:p-24 text-center shadow-bento">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-6xl font-serif font-black text-[#111827] leading-tight"
        >
          Return Filing<br />
          <span className="text-[#2563eb]">(ITR, GST, TDS, FSSAI & More)</span>
        </motion.h1>
      </section>

      <section className="px-4">
        <div className="flex items-center gap-4 mb-16 px-12 justify-center">
            <span className="h-px bg-gray-200 flex-grow max-w-[100px]"></span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#111827] italic">How it's Work?</h2>
            <span className="h-px bg-gray-200 flex-grow max-w-[100px]"></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filingSteps.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-10 h-10 bg-[#52c41a] text-white rounded-lg flex items-center justify-center font-bold mb-6 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform">
                {step.num}
              </div>
              <h3 className="text-xl font-bold text-[#111827] mb-3">{step.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed px-4">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="grid grid-cols-1 gap-8 px-4">
        {filingCategories.map((cat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-gray-100 rounded-bento p-8 md:p-12 shadow-bento hover:shadow-xl transition-shadow flex flex-col items-center text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-[#374151] mb-6">{cat.title}</h2>
            <p className="text-gray-500 max-w-4xl text-lg mb-8 leading-relaxed">
              {cat.desc}
            </p>

            <div className="mb-10 text-left w-fit mx-auto">
              <span className="text-green-700 font-bold block mb-4 text-center">Steps:</span>
              <ul className="space-y-2">
                {cat.steps.map((s, si) => (
                  <li key={si} className="flex items-start gap-2 text-gray-600 text-sm">
                    <span className="font-bold text-gray-400">{si + 1}.</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button className="bg-[#52c41a] text-white font-bold py-4 px-12 rounded-xl hover:opacity-90 transition-all shadow-lg shadow-green-500/20">
              {cat.btnText}
            </button>
          </motion.div>
        ))}
      </section>
    </main>
  );
};

export default ReturnFilingPage;
