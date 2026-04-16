import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Icons, services } from "../constants";

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSearchResults([]);
      return;
    }
    const filtered = services.filter(s => 
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    );
    setSearchResults(filtered);
  }, [searchQuery]);

  return (
    <motion.div
      key="home"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col gap-6"
    >
      <main className="max-w-7xl mx-auto w-full grid grid-cols-12 gap-6 auto-rows-min">
        <section className="col-span-12 row-span-2 bg-white border border-gray-200 rounded-bento p-8 md:p-12 shadow-bento flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:w-2/3"
          >
            <h1 className="text-4xl md:text-6xl font-black text-[#111827] mb-6 leading-[1.1] tracking-tighter">
              Reliable <span className="text-[#2563eb]">Compliance</span> Solutions.
            </h1>
            <p className="text-lg text-gray-500 mb-10 leading-relaxed max-w-lg">
              Simplifying tax filing and providing expert-led consultancy 
              to help your business run smarter and faster.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-4 relative">
              <div className="relative flex-grow">
                <Icons.Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search tax services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#f3f4f6] border border-gray-100 py-3.5 pl-12 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563eb]/20 transition-all font-medium"
                />
              </div>
              <button className="bg-[#2563eb] text-white font-bold py-3.5 px-8 rounded-full hover:opacity-90 transition-all flex items-center justify-center gap-2">
                Search <Icons.ArrowRight className="w-5 h-5" />
              </button>

              <AnimatePresence>
                {searchQuery && searchResults.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-gray-100 shadow-2xl p-2 z-50 max-h-60 overflow-y-auto"
                  >
                    {searchResults.map((s) => (
                      <Link
                        key={s.id}
                        to={s.id === 'return-filing' ? '/services/return-filing' : `/services/${s.id}`}
                        className="flex items-center gap-3 p-3 rounded-xl hover:bg-[#f3f4f6] transition-colors cursor-pointer group"
                      >
                        <div className="p-2 bg-[#f3f4f6] rounded-lg text-[#2563eb] group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                          {s.icon}
                        </div>
                        <div>
                          <div className="font-bold text-sm text-[#111827]">{s.title}</div>
                          <div className="text-[10px] text-gray-400 font-medium">{s.tags.join(', ')}</div>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
                {searchQuery && searchResults.length === 0 && (
                   <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-gray-100 shadow-2xl p-6 z-50 text-center"
                  >
                    <p className="text-gray-400 font-medium text-sm">No services found for "{searchQuery}"</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </section>

        <div className="col-span-12 md:col-span-6 lg:col-start-7 lg:col-span-3 row-span-1 bg-white border border-gray-200 rounded-bento p-6 shadow-bento flex items-center gap-6">
          <div className="flex -space-x-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`w-12 h-12 rounded-full border-2 border-white overflow-hidden ${i === 1 ? 'bg-orange-100' : i === 2 ? 'bg-purple-100' : 'bg-green-100'}`}>
                <img 
                  src={`https://picsum.photos/seed/user-${i}/100/100`} 
                  alt="User" 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
            ))}
            <div className="w-12 h-12 rounded-full border-2 border-white bg-[#e6f4ea] flex items-center justify-center text-green-700 font-bold text-xl">
              +
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-[#111827]">50+</div>
            <div className="text-sm font-medium text-gray-400">Individual CA Freelancer</div>
          </div>
        </div>

        <div className="col-span-12 md:col-span-6 lg:col-span-3 row-span-1 bg-white border border-gray-200 rounded-bento p-6 shadow-bento flex flex-col justify-center gap-2">
          <div className="text-2xl font-black text-[#111827]">A+ Rating</div>
          <div className="flex items-center gap-2">
            <div className="flex text-yellow-400">
              {[1, 2, 3, 4, 5].map((i) => (
                <Icons.Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <div className="text-sm font-medium text-gray-400">4.78 (10k+)</div>
          </div>
        </div>

        <div className="col-span-12 mt-4">
          <div className="flex items-center gap-4 mb-8">
            <span className="h-px bg-gray-200 flex-grow"></span>
            <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400">Our Services</h2>
            <span className="h-px bg-gray-200 flex-grow"></span>
          </div>
        </div>

        {services.map((service, idx) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.05 }}
            className="col-span-12 md:col-span-4 row-span-1 bg-white border border-gray-200 rounded-bento p-6 shadow-bento flex flex-col group cursor-pointer"
          >
            <Link 
              to={service.id === 'return-filing' ? '/services/return-filing' : `/services/${service.id}`}
              className="flex flex-col h-full"
            >
              <div className="bg-[#f3f4f6] p-3 w-fit rounded-xl text-[#2563eb] mb-4">
                {service.icon}
              </div>
              <h3 className="text-lg font-bold mb-2 text-[#111827]">{service.title}</h3>
              <p className="text-sm text-gray-500 mb-6 flex-grow leading-relaxed">{service.description}</p>
              <div className="flex items-center gap-2 text-[#2563eb] font-bold text-sm group-hover:gap-3 transition-all">
                Know More <Icons.ChevronRight className="w-4 h-4" />
              </div>
            </Link>
          </motion.div>
        ))}

        <section className="col-span-12 bg-white border border-gray-200 rounded-bento p-8 md:p-12 shadow-bento flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <span className="text-xs font-bold text-[#2563eb] uppercase tracking-widest mb-4 block">Expertise</span>
            <h2 className="text-3xl font-bold text-[#111827] mb-6 tracking-tight">
              Why Businesses Trust TaxSafar.
            </h2>
            <div className="space-y-4">
              {[
                { title: "Expert Led", icon: <Icons.Award className="w-4 h-4" /> },
                { title: "Transparent Pricing", icon: <Icons.ShieldCheck className="w-4 h-4" /> },
                { title: "Tech-Driven", icon: <Icons.Zap className="w-4 h-4" /> }
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-3 text-gray-600">
                  <div className="text-[#2563eb]">{item.icon}</div>
                  <span className="text-sm font-semibold">{item.title}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="md:w-1/2 h-full min-h-[300px]">
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
              alt="Team"
              className="rounded-3xl w-full h-full object-cover shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>
      </main>
    </motion.div>
  );
};

export default HomePage;
