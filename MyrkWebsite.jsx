'use client';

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
    <div className="min-h-screen bg-background text-foreground">
      <header className="p-6 flex justify-between items-center border-b">
        <h1 className="text-2xl font-bold">MYRK</h1>
        <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      <section className="p-10 text-center">
        <h2 className="text-4xl font-bold mb-4">Define Your Floor</h2>
        <p>Custom handcrafted rugs for modern interiors.</p>
      </section>

      <section className="p-10 max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Commission a Rug</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
          <Input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <Textarea name="design" placeholder="Describe your rug..." value={form.design} onChange={handleChange} />
          <Button type="submit">Submit</Button>
        </form>
      </section>

      <footer className="p-6 text-center border-t">
        <p>© {new Date().getFullYear()} MYRK</p>
      </footer>
    </div>
  );
}
