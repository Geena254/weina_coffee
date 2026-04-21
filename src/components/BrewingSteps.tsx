import { motion } from "framer-motion";
import { Scaling, Zap, Droplets, Coffee } from "lucide-react";

const steps = [
  {
    title: "Grind",
    icon: Scaling,
    desc: "Consistent burr grinding is essential. Medium-fine for pour-over, extra fine for espresso.",
    animation: { rotate: [0, 10, -10, 0] }
  },
  {
    title: "Heat",
    icon: Zap,
    desc: "We use filtered water heated to exactly 205°F to extract flavors without bitterness.",
    animation: { scale: [1, 1.1, 1] }
  },
  {
    title: "Bloom",
    icon: Droplets,
    desc: "Pour just enough water to wet the grounds. Wait 30s as gases escape (the bloom).",
    animation: { y: [0, -5, 0] }
  },
  {
    title: "Pour",
    icon: Coffee,
    desc: "Continue pouring in slow, circular motions. The steady stream ensures even extraction.",
    animation: { x: [0, 5, -5, 0] }
  }
];

export default function BrewingSteps() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {steps.map((step, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="relative bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col items-center text-center group overflow-hidden"
        >
          {/* Background Decorative Element */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D2B48C]/5 rounded-bl-full transition-all group-hover:scale-150 group-hover:bg-[#D2B48C]/10" />
          
          <motion.div 
            animate={step.animation}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 bg-[#FDFBF7] rounded-2xl flex items-center justify-center text-[#A67B5B] mb-6 shadow-sm border border-[#A67B5B]/10"
          >
            <step.icon className="w-8 h-8" />
          </motion.div>
          
          <h3 className="text-xl font-serif font-bold text-[#4B3621] mb-4">
            {i + 1}. {step.title}
          </h3>
          <p className="text-[#4B3621]/60 text-sm leading-relaxed">
            {step.desc}
          </p>

          <div className="mt-8 w-8 h-8 rounded-full bg-[#4B3621] text-white flex items-center justify-center text-xs font-bold shadow-md">
            {i + 1}
          </div>
        </motion.div>
      ))}
    </div>
  );
}