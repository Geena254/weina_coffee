import { motion } from "framer-motion";
import { Coffee, Award, Users, Globe } from "lucide-react";

export default function About() {
  return (
    <div className="pt-24 pb-20 overflow-hidden">
      {/* Hero */}
      <section className="container mx-auto px-4 py-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="w-24 h-24 bg-[#4B3621] rounded-3xl flex items-center justify-center text-[#D2B48C] mb-12"
        >
          <Coffee className="w-12 h-12" />
        </motion.div>
        <h1 className="text-5xl md:text-7xl font-serif font-bold text-[#4B3621] mb-8">
          The Story of <br /> Estate Roasters
        </h1>
        <p className="max-w-2xl text-xl text-[#4B3621]/60 leading-relaxed font-light">
          Founded in 1994, we started with a simple belief: coffee should be more than a caffeine fix. 
          It should be an experience of place, history, and craft.
        </p>
      </section>

      {/* Grid Content */}
      <section className="bg-white py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif font-bold text-[#4B3621] mb-6">Sustainable by Design</h2>
              <p className="text-[#4B3621]/70 text-lg leading-relaxed mb-8">
                We work directly with farmers in Ethiopia, Colombia, and Brazil, cutting out the middlemen 
                to ensure that the people who grow our coffee are the ones who benefit most from its success.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-[#A67B5B]">100%</div>
                  <div className="text-sm uppercase tracking-widest text-[#4B3621]/40 font-bold">Direct Trade</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-[#A67B5B]">28+</div>
                  <div className="text-sm uppercase tracking-widest text-[#4B3621]/40 font-bold">Partner Farms</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-[#A67B5B]">zero</div>
                  <div className="text-sm uppercase tracking-widest text-[#4B3621]/40 font-bold">Plastic Waste</div>
                </div>
                <div className="space-y-2">
                  <div className="text-3xl font-bold text-[#A67B5B]">15k+</div>
                  <div className="text-sm uppercase tracking-widest text-[#4B3621]/40 font-bold">Happy Daily Drinkers</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img 
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=800" 
                alt="Coffee Farm" 
                className="rounded-3xl shadow-2xl relative z-10"
              />
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#D2B48C]/20 rounded-full blur-3xl -z-0"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#4B3621]">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Quality First",
                icon: Award,
                desc: "We never compromise. If a batch isn't perfect, we don't sell it."
              },
              {
                title: "Community Rooted",
                icon: Users,
                desc: "Our cafes are spaces for connection, conversation, and creativity."
              },
              {
                title: "Global Impact",
                icon: Globe,
                desc: "Respecting the earth and the diverse cultures that give us coffee."
              }
            ].map((value, i) => (
              <div key={i} className="text-center p-8 bg-[#FDFBF7] rounded-3xl border border-[#4B3621]/5 shadow-sm">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#A67B5B] mx-auto mb-6 shadow-md">
                  <value.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#4B3621] mb-4">{value.title}</h3>
                <p className="text-[#4B3621]/60 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}