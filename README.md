import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Moon, Sun, ArrowRight, Layers, PenTool, Wind, Truck } from "lucide-react";

export default function MyrkWebsite() {
  const [form, setForm] = useState({ name: "", email: "", design: "" });
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch for dark mode toggle
  useEffect(() => setMounted(true), []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Proposal submitted. The MYRK team will contact you shortly.");
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground transition-colors duration-500">
      
      {/* --- HEADER --- */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 p-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-black tracking-tighter uppercase">MYRK</h1>
          <div className="flex items-center gap-6">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="rounded-full"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </Button>
            <Button className="rounded-full px-8 font-bold uppercase tracking-widest text-xs">
              Enquire
            </Button>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="py-32 px-10 text-center max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter mb-8 uppercase leading-[0.9]">
            Define <br /> Your Floor.
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light tracking-wide leading-relaxed">
            High-fidelity textiles hand-tufted for modern interiors. 
            MYRK transforms raw wool into architectural statements.
          </p>
        </motion.div>
      </section>

      {/* --- THE MYRK PROTOCOL (Process) --- */}
      <section className="py-24 px-10 bg-secondary/20 border-y border-border">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-sm uppercase tracking-[0.4em] font-black text-muted-foreground mb-16 text-center">
            The MYRK Protocol
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            {[
              { step: "01", icon: <PenTool size={20} />, title: "Conceptualize", desc: "Share your vision, dimensions, and color palette." },
              { step: "02", icon: <Layers size={20} />, title: "Refine", desc: "We provide a digital mock-up and material samples." },
              { step: "03", icon: <Wind size={20} />, title: "Tuft", desc: "Hand-crafted using premium New Zealand wool." },
              { step: "04", icon: <Truck size={20} />, title: "Deliver", desc: "Expertly finished and shipped to your gallery or home." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="flex items-center gap-3 mb-4">
                   <span className="text-xs font-black px-2 py-1 bg-primary text-primary-foreground rounded-sm">{item.step}</span>
                   <div className="text-muted-foreground">{item.icon}</div>
                </div>
                <h3 className="text-xl font-bold mb-2 tracking-tight uppercase">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- COMMISSION FORM --- */}
      <section className="py-28 px-10">
        <div className="max-w-xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black mb-2 uppercase tracking-tighter">Commission</h2>
            <p className="text-muted-foreground italic font-serif">A limited number of slots remain for this quarter.</p>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input
                name="name"
                placeholder="Name"
                className="bg-secondary/30 border-none h-14 rounded-none focus-visible:ring-1 focus-visible:ring-primary"
                value={form.name}
                onChange={handleChange}
              />
              <Input
                name="email"
                type="email"
                placeholder="Email"
                className="bg-secondary/30 border-none h-14 rounded-none focus-visible:ring-1 focus-visible:ring-primary"
                value={form.email}
                onChange={handleChange}
              />
            </div>
            <Textarea
              name="design"
              placeholder="Describe the piece (vibe, colors, dimensions)..."
              className="bg-secondary/30 border-none min-h-[180px] rounded-none focus-visible:ring-1 focus-visible:ring-primary"
              value={form.design}
              onChange={handleChange}
            />
            <Button type="submit" className="w-full h-14 text-lg font-black uppercase tracking-widest rounded-none transition-all hover:tracking-[0.2em]">
              Submit Proposal <ArrowRight className="ml-2" size={18} />
            </Button>
          </form>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="p-16 text-center bg-background border-t border-border">
        <div className="text-4xl font-black mb-6 tracking-tighter uppercase">MYRK</div>
        <nav className="flex justify-center gap-8 mb-8 text-xs uppercase tracking-widest text-muted-foreground">
          <a href="#" className="hover:text-foreground transition-colors">Instagram</a>
          <a href="#" className="hover:text-foreground transition-colors">Archive</a>
          <a href="#" className="hover:text-foreground transition-colors">Terms</a>
        </nav>
        <p className="text-[10px] text-muted-foreground/60 uppercase tracking-[0.3em]">
          © {new Date().getFullYear()} MYRK STUDIO. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
