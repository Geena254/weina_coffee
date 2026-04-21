import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TreePine, Sun, Thermometer, Box, ArrowRight } from "lucide-react";

const steps = [
  {
    title: "Cultivation",
    desc: "Coffee begins as seeds planted in large beds in shaded nurseries. Only the strongest saplings are transplanted to mountainous regions with rich soil.",
    icon: TreePine,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b190ab27-a890-4061-b9c1-a281c416ca73/process-cherries-6f168ae4-1776769094818.webp",
    color: "#059669"
  },
  {
    title: "Harvesting",
    desc: "Once the 'cherries' turn bright red, they are hand-picked. Direct-trade ensures pickers are paid fairly for selecting only the ripest fruit.",
    icon: Sun,
    image: "https://images.unsplash.com/photo-1594488687126-7d3d1f5e0a1b?auto=format&fit=crop&q=80&w=800",
    color: "#EA580C"
  },
  {
    title: "Roasting",
    desc: "The green beans are roasted in small batches. This chemical reaction transforms the beans into the aromatic brown ones we recognize.",
    icon: Thermometer,
    image: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b190ab27-a890-4061-b9c1-a281c416ca73/process-roasted-beans-8f9bffc8-1776769095261.webp",
    color: "#4B3621"
  },
  {
    title: "Packaging",
    desc: "Immediately after roasting, beans are sealed in nitrogen-flushed bags with one-way valves to preserve peak flavor and aroma.",
    icon: Box,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=800",
    color: "#A67B5B"
  }
];

export default function InteractiveTimeline() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      {/* Left: Interactive Controls */}
      <div className="space-y-4">
        {steps.map((step, idx) => (
          <motion.button
            key={idx}
            onClick={() => setActiveStep(idx)}
            className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex items-start gap-5 ${
              activeStep === idx 
                ? "border-[#4B3621] bg-white shadow-xl translate-x-4" 
                : "border-transparent bg-gray-50 hover:bg-white"
            }`}
            whileHover={activeStep !== idx ? { x: 5 } : {}}
          >
            <div 
              className={`p-3 rounded-xl transition-colors ${
                activeStep === idx ? "bg-[#4B3621] text-white" : "bg-white text-[#4B3621]/40"
              }`}
            >
              <step.icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className={`text-xl font-bold mb-1 ${activeStep === idx ? "text-[#4B3621]" : "text-[#4B3621]/60"}`}>
                {step.title}
              </h3>
              <p className={`text-sm leading-relaxed ${activeStep === idx ? "text-[#4B3621]/80" : "text-[#4B3621]/40"}`}>
                {step.desc}
              </p>
            </div>
            {activeStep === idx && (
              <ArrowRight className="w-5 h-5 text-[#4B3621] mt-1 ml-auto" />
            )}
          </motion.button>
        ))}
      </div>

      {/* Right: Visual representation */}
      <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl bg-gray-100">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            <img
              src={steps[activeStep].image}
              alt={steps[activeStep].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4B3621]/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-8 left-8 right-8">
              <span className="text-white/60 text-xs font-bold uppercase tracking-[0.2em] mb-2 block">
                Step {activeStep + 1} of 4
              </span>
              <h4 className="text-3xl font-serif font-bold text-white mb-2">
                {steps[activeStep].title}
              </h4>
              <div 
                className="h-1 bg-white/30 rounded-full w-full overflow-hidden"
              >
                <motion.div 
                  className="h-full bg-white"
                  initial={{ width: 0 }}
                  animate={{ width: `${((activeStep + 1) / 4) * 100}%` }}
                  transition={{ duration: 0.8 }}
                />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}