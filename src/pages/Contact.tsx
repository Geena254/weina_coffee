import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! We'll get back to you soon.");
  };

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <motion.h1 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl font-serif font-bold text-[#4B3621] mb-8"
              >
                Let's <span className="text-[#A67B5B]">Connect</span>
              </motion.h1>
              <p className="text-[#4B3621]/60 text-lg mb-12">
                Have a question about our beans, want to partner with us, or just want to talk coffee? 
                Drop us a line and our team will get back to you.
              </p>

              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#A67B5B] shadow-md shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#4B3621] text-lg">Our Flagship Cafe</h3>
                    <p className="text-[#4B3621]/60">123 Roaster's Row, Coffee District<br />Seattle, WA 98101</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#A67B5B] shadow-md shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#4B3621] text-lg">Email Us</h3>
                    <p className="text-[#4B3621]/60">hello@estateroasters.com<br />wholesale@estateroasters.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#A67B5B] shadow-md shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#4B3621] text-lg">Call Us</h3>
                    <p className="text-[#4B3621]/60">+1 (555) 123-4567</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white p-10 rounded-[3rem] shadow-2xl border border-gray-100"
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#4B3621]/60 ml-1">Full Name</label>
                    <Input placeholder="John Doe" className="rounded-2xl border-gray-100 bg-gray-50 focus:bg-white h-14" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-[#4B3621]/60 ml-1">Email Address</label>
                    <Input type="email" placeholder="john@example.com" className="rounded-2xl border-gray-100 bg-gray-50 focus:bg-white h-14" required />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#4B3621]/60 ml-1">Subject</label>
                  <Input placeholder="Wholesale Inquiry" className="rounded-2xl border-gray-100 bg-gray-50 focus:bg-white h-14" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-[#4B3621]/60 ml-1">Message</label>
                  <Textarea placeholder="Tell us how we can help..." className="rounded-2xl border-gray-100 bg-gray-50 focus:bg-white min-h-[150px] resize-none" required />
                </div>
                <Button className="w-full bg-[#4B3621] hover:bg-[#2C1E12] text-white py-8 text-lg rounded-2xl font-bold group shadow-xl">
                  Send Message
                  <Send className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}