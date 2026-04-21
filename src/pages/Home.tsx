import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Coffee, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/b190ab27-a890-4061-b9c1-a281c416ca73/hero-cafe-interior-00b9be56-1776769094679.webp"
            alt="Premium Cafe Interior"
            className="w-full h-full object-cover scale-105"
          />
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[8px]"></div>
        </div>

        <div className="container relative z-10 px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-[#D2B48C] uppercase bg-white/10 backdrop-blur-md rounded-full border border-white/20">
              Artisanal Coffee Since 1994
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Crafting the Perfect <br />
              <span className="text-[#D2B48C]">Morning Ritual</span>
            </h1>
            <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/80 mb-10 leading-relaxed font-light">
              Experience the journey of the bean from sustainable high-altitude farms to your cup. 
              Pure, ethical, and roasted to perfection.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/menu">
                <Button className="bg-[#D2B48C] hover:bg-[#c1a37c] text-[#4B3621] px-10 py-7 text-lg rounded-full font-bold group shadow-xl">
                  Explore Menu
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/process">
                <Button variant="outline" className="border-white/40 text-primary hover:bg-white/10 px-10 py-7 text-lg rounded-full backdrop-blur-sm">
                  Our Process
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white/50 rounded-full"></div>
          </div>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-[#4B3621] mb-4">Popular Roasts</h2>
            <div className="w-20 h-1 bg-[#D2B48C] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Signature Espresso",
                desc: "Dark, rich, and velvety with notes of dark chocolate.",
                img: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b190ab27-a890-4061-b9c1-a281c416ca73/menu-espresso-57b4de0e-1776769097007.webp",
                price: "Ksh. 1,500"
              },
              {
                title: "Golden Latte Blend",
                desc: "A smooth medium roast perfect for creamy latte art.",
                img: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b190ab27-a890-4061-b9c1-a281c416ca73/menu-latte-28145e98-1776769096223.webp",
                price: "Ksh. 1,800"
              },
              {
                title: "Ethio-Origin Beans",
                desc: "Floral and citrusy single origin from Ethiopian highlands.",
                img: "https://storage.googleapis.com/dala-prod-public-storage/generated-images/b190ab27-a890-4061-b9c1-a281c416ca73/process-roasted-beans-8f9bffc8-1776769095261.webp",
                price: "Ksh. 2,200"
              }
            ].map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl mb-6 shadow-lg">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-md">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  </div>
                </div>
                <h3 className="text-2xl font-serif font-bold text-[#4B3621] mb-2">{product.title}</h3>
                <p className="text-[#4B3621]/60 mb-4">{product.desc}</p>
                <span className="text-xl font-bold text-[#A67B5B]">{product.price}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Discovery Section */}
      <section className="py-24 bg-white text-[#2C1810]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/b190ab27-a890-4061-b9c1-a281c416ca73/process-pour_over-9d530ffc-1776769096988.webp"
                alt="Brewing"
                className="rounded-3xl shadow-2xl"
              />
            </div>
            <div className="flex-1">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Discover the Secret Behind Every Cup</h2>
              <p className="text-[#2C1810]/70 text-lg mb-8 leading-relaxed">
                From the careful selection of green cherries to the scientific precision of our roasting process, we leave nothing to chance. 
                Our Master Roasters monitor every batch to ensure the unique character of each origin is preserved.
              </p>
              <div className="space-y-4">
                {[
                  "Ethically sourced from direct-trade farms",
                  "Small-batch roasting for maximum freshness",
                  "Expertly curated flavor profiles",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#D2B48C] flex items-center justify-center text-[#4B3621]">
                      <Coffee className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-lg">{item}</span>
                  </div>
                ))}
              </div>
              <Button className="mt-10 bg-[#D2B48C] hover:bg-[#c1a37c] text-[#4B3621] px-8 py-6 rounded-full font-bold">
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}