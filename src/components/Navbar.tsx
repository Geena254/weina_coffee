import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Coffee, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "The Process", path: "/process" },
  { name: "Menu", path: "/menu" },
  { name: "Our Story", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-[#4B3621] p-1.5 rounded-lg group-hover:rotate-12 transition-transform">
              <Coffee className="w-6 h-6 text-[#D2B48C]" />
            </div>
            <span className="text-xl font-serif font-bold tracking-tight text-[#4B3621]">
              ESTATE <span className="text-[#A67B5B]">ROASTERS</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#A67B5B] ${
                  location.pathname === link.path ? "text-[#4B3621] font-bold" : "text-[#4B3621]/70"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Button className="bg-[#4B3621] hover:bg-[#2C1E12] text-white rounded-full px-6">
              Order Now
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-[#4B3621]"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-6">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-lg font-medium ${
                    location.pathname === link.path ? "text-[#4B3621]" : "text-[#4B3621]/60"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Button className="bg-[#4B3621] hover:bg-[#2C1E12] text-white w-full py-6 text-lg">
                Order Now
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}