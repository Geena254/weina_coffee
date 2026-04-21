import { motion } from "framer-motion";
import InteractiveTimeline from "@/components/InteractiveTimeline";
import BrewingSteps from "@/components/BrewingSteps";

export default function Process() {
  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold text-[#4B3621] mb-6"
          >
            The Journey of <span className="text-[#A67B5B]">the Bean</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-[#4B3621]/70 leading-relaxed"
          >
            We believe that great coffee is the result of thousands of small, careful decisions. 
            From the soil it grows in to the temperature of the water used to brew it, every detail matters.
          </motion.p>
        </div>

        {/* Section 1: Generation Process */}
        <section className="mb-32">
          <div className="flex items-center gap-4 mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-[#A67B5B]">01</span>
            <h2 className="text-3xl font-serif font-bold text-[#4B3621]">Coffee Generation</h2>
            <div className="flex-1 h-px bg-[#4B3621]/10"></div>
          </div>
          <InteractiveTimeline />
        </section>

        {/* Section 2: Brewing Process */}
        <section>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-sm font-bold uppercase tracking-widest text-[#A67B5B]">02</span>
            <h2 className="text-3xl font-serif font-bold text-[#4B3621]">The Perfect Brew</h2>
            <div className="flex-1 h-px bg-[#4B3621]/10"></div>
          </div>
          <BrewingSteps />
        </section>
      </div>
    </div>
  );
}