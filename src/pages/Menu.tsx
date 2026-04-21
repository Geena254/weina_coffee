import { motion } from "framer-motion";
import { Coffee, Filter, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const menuItems = [
  {
    category: "Signature Espresso",
    items: [
      { name: "House Blend Espresso", price: "$3.50", desc: "Our secret triple-origin blend with a thick caramel crema." },
      { name: "Cortado", price: "$4.00", desc: "Equal parts espresso and warm silky milk." },
      { name: "Flat White", price: "$4.50", desc: "Velvety micro-foam poured over a double ristretto." },
    ]
  },
  {
    category: "Pour Over & Brew",
    items: [
      { name: "Ethiopian Yirgacheffe", price: "$5.50", desc: "Vibrant citrus notes with a floral jasmine finish." },
      { name: "Colombian Huila", price: "$5.00", desc: "Sweet toffee, red apple acidity, and a smooth body." },
      { name: "Cold Brew Reserve", price: "$4.75", desc: "Steeped for 18 hours. Low acidity, high caffeine." },
    ]
  },
  {
    category: "Seasonal Specials",
    items: [
      { name: "Honey Lavender Latte", price: "$6.25", desc: "Local honey and dried lavender buds infused into espresso." },
      { name: "Maple Pecan Macchiato", price: "$6.50", desc: "Real maple syrup, toasted pecan, and sea salt." },
    ]
  }
];

export default function Menu() {
  return (
    <div className="pt-32 pb-24 bg-[#FDFBF7]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[#A67B5B] font-bold tracking-[0.3em] uppercase text-sm block mb-4"
          >
            The Collection
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-serif font-bold text-[#4B3621] mb-6"
          >
            Curated Menu
          </motion.h1>
          <p className="max-w-xl mx-auto text-[#4B3621]/60">
            Hand-picked beans, roasted in small batches, and brewed to perfection by our master baristas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {menuItems.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-serif font-bold text-[#4B3621] whitespace-nowrap">
                  {category.category}
                </h2>
                <div className="flex-1 h-px bg-[#4B3621]/10"></div>
              </div>

              <div className="space-y-10">
                {category.items.map((item, i) => (
                  <div key={i} className="group cursor-default">
                    <div className="flex justify-between items-baseline mb-2">
                      <h3 className="text-xl font-bold text-[#4B3621] group-hover:text-[#A67B5B] transition-colors flex items-center gap-2">
                        {item.name}
                        {i === 0 && <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />}
                      </h3>
                      <span className="text-lg font-bold text-[#A67B5B]">{item.price}</span>
                    </div>
                    <p className="text-[#4B3621]/50 text-sm leading-relaxed border-b border-dashed border-[#4B3621]/10 pb-4">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 text-center">
          <div className="inline-flex flex-col items-center bg-[#4B3621] text-white p-12 rounded-[3rem] shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <img src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/b190ab27-a890-4061-b9c1-a281c416ca73/process-roasted-beans-8f9bffc8-1776769095261.webp" alt="bg" className="w-full h-full object-cover" />
            </div>
            <Coffee className="w-12 h-12 text-[#D2B48C] mb-6 relative z-10" />
            <h2 className="text-3xl font-serif font-bold mb-4 relative z-10">Want a custom brew?</h2>
            <p className="text-white/70 mb-8 max-w-md relative z-10">
              Our baristas love a challenge. Talk to us about your flavor preferences and we'll craft something unique just for you.
            </p>
            <Button className="bg-[#D2B48C] hover:bg-[#c1a37c] text-[#4B3621] px-10 py-6 rounded-full font-bold relative z-10">
              Visit Our Cafe
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}