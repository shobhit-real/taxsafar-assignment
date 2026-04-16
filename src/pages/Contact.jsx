import { motion } from "framer-motion"

const ContactPage = () => {
  return (
    <main className="max-w-7xl mx-auto w-full flex flex-col gap-12 pb-24 px-4">

      <section className="bg-[#f0fdf4] rounded-bento p-12 md:p-24 text-center shadow-bento border border-green-100">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-4xl md:text-5xl font-serif font-black text-[#111827] mb-4"
        >
          Contact Us
        </motion.h1>
        <p className="text-gray-500 text-lg">Have any questions or need help with our services? Reach out to us!</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Get in Touch Form */}
        <section className="bg-white rounded-bento p-8 md:p-12 shadow-bento border border-gray-100">
          <h2 className="text-2xl font-bold text-[#111827] mb-8">Get in Touch</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 transition-all font-medium"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Email *</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 transition-all font-medium"
                  placeholder="Enter your email"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Mobile Number *</label>
              <input 
                type="tel" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 transition-all font-medium"
                placeholder="Enter mobile number"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Service Interested In *</label>
              <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 transition-all bg-white font-medium">
                <option>Select a Service</option>
                <option>Income Tax Return (ITR)</option>
                <option>GST Return Filing</option>
                <option>Company Registration</option>
                <option>Assessment & Notice Resolution</option>
                <option>Bookkeeping & Accounting</option>
                <option>Consultancy</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
              <textarea 
                rows={4}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 transition-all font-medium"
                placeholder="How can we help you?"
              ></textarea>
            </div>
            <button className="w-full bg-[#2563eb] text-white font-bold py-4 rounded-xl hover:opacity-90 transition-all shadow-lg shadow-blue-500/20">
              Submit Now
            </button>
          </form>
        </section>

        {/* Contact info */}
        <section className="flex flex-col gap-8">
          <div className="bg-white rounded-bento p-8 md:p-10 shadow-bento border border-gray-100">
            <h2 className="text-2xl font-bold text-[#111827] mb-8">Contact Information</h2>
            <div className="space-y-6 text-gray-600 font-medium">
              <p><span className="text-[#111827] font-bold">Company:</span> Swilesure Private Limited</p>
              <p><span className="text-[#111827] font-bold">Platform:</span> Taxsafar</p>
              <p><span className="text-[#111827] font-bold">Email:</span> support@taxsafar.com</p>
              <p><span className="text-[#111827] font-bold">Phone:</span> +91-9784818899</p>
              <p className="leading-relaxed">
                <span className="text-[#111827] font-bold block mb-2">Office Address:</span>
                Swilesure Private Limited, SEAT NO-15, GF21 AND GF22, JAIPUR ELECTRIC MARKET, NEAR RIDDHI SIDDHI CIRCLE, SHRI HANS MARG, JAIPUR Rajasthan, India
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default ContactPage;
