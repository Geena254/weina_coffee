import { Link } from "react-router-dom";
import { Coffee, Instagram, Twitter, Facebook, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-[#4B3621] text-white pt-20 pb-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-white/10 p-1.5 rounded-lg">
                <Coffee className="w-6 h-6 text-[#D2B48C]" />
              </div>
              <span className="text-xl font-serif font-bold tracking-tight text-white">
                WEINA <span className="text-[#D2B48C]">COFFEE</span>
              </span>
            </Link>
            <p className="text-white/60 leading-relaxed">
              Elevating the daily coffee experience through sustainable sourcing and artisan roasting since 1994.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#D2B48C] hover:text-[#4B3621] transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-4 text-white/60">
              <li><Link to="/" className="hover:text-[#D2B48C] transition-colors">Home</Link></li>
              <li><Link to="/process" className="hover:text-[#D2B48C] transition-colors">Our Process</Link></li>
              <li><Link to="/menu" className="hover:text-[#D2B48C] transition-colors">Coffee Menu</Link></li>
              <li><Link to="/about" className="hover:text-[#D2B48C] transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-[#D2B48C] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Visit Us</h3>
            <ul className="space-y-4 text-white/60">
              <li>123 Roaster's Row<br />Seattle, WA 98101</li>
              <li>Mon - Fri: 7am - 8pm</li>
              <li>Sat - Sun: 8am - 9pm</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-6">Join the Roast</h3>
            <p className="text-white/60 mb-6">Get weekly coffee tips and early access to new bean drops.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 w-full focus:outline-none focus:border-[#D2B48C] text-sm"
              />
              <Button size="icon" className="bg-[#D2B48C] hover:bg-[#c1a37c] text-[#4B3621] shrink-0">
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/40">
          <p>© 2024 WEINA COFFEE. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}