"use client";

import { artistData } from "@/data/artist";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { Mail, MapPin, Camera, MessageCircle, Briefcase } from "lucide-react";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: "", email: "", inquiry: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission since there is no backend
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", inquiry: "", message: "" });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/[0.02] blur-[200px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <ScrollReveal direction="right">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
              Let's<br/>Collaborate
            </h1>
            <p className="text-neutral-400 max-w-md text-lg mb-12">
              Available for brand partnerships, creative direction, gallery exhibitions, and cinematic visual projects worldwide.
            </p>
            
            <div className="space-y-8 mb-16">
              <div className="flex items-start gap-6">
                <div className="p-4 glass rounded-full shrink-0">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-sm uppercase tracking-widest text-neutral-500 font-bold mb-1">Direct Inquiries</h3>
                  <a href={`mailto:${artistData.email}`} className="text-xl text-white hover:text-yellow-500 transition-colors font-medium">
                    {artistData.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="p-4 glass rounded-full shrink-0">
                  <MapPin className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-sm uppercase tracking-widest text-neutral-500 font-bold mb-1">Studios</h3>
                  <p className="text-xl text-white font-medium">{artistData.location}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <a href={artistData.socials.instagram} target="_blank" rel="noreferrer" className="p-4 glass rounded-full hover:bg-white hover:text-black transition-all">
                <Camera size={24} />
              </a>
              <a href={artistData.socials.twitter} target="_blank" rel="noreferrer" className="p-4 glass rounded-full hover:bg-white hover:text-black transition-all">
                <MessageCircle size={24} />
              </a>
              <a href={artistData.socials.linkedin} target="_blank" rel="noreferrer" className="p-4 glass rounded-full hover:bg-white hover:text-black transition-all">
                <Briefcase size={24} />
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.2} direction="left">
            <form onSubmit={handleSubmit} className="glass p-10 md:p-14 rounded-3xl flex flex-col gap-6">
              <h2 className="text-2xl font-bold uppercase tracking-widest mb-6">Send a Message</h2>
              
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-xs uppercase tracking-widest text-neutral-400 font-bold ml-2">Name</label>
                <input 
                  type="text" 
                  id="name"
                  required
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-neutral-600 focus:outline-none focus:border-white/50 transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest text-neutral-400 font-bold ml-2">Email</label>
                <input 
                  type="email" 
                  id="email"
                  required
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-neutral-600 focus:outline-none focus:border-white/50 transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="inquiry" className="text-xs uppercase tracking-widest text-neutral-400 font-bold ml-2">Inquiry Type</label>
                <select 
                  id="inquiry"
                  value={formData.inquiry}
                  onChange={e => setFormData({...formData, inquiry: e.target.value})}
                  className="bg-black/50 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-white/50 transition-colors appearance-none"
                >
                  <option value="General">General Inquiry</option>
                  <option value="Partnership">Brand Partnership</option>
                  <option value="Direction">Creative Direction</option>
                  <option value="Press">Press / Media</option>
                </select>
              </div>

              <div className="flex flex-col gap-2 mb-4">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-neutral-400 font-bold ml-2">Message</label>
                <textarea 
                  id="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder-neutral-600 focus:outline-none focus:border-white/50 transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`py-5 rounded-xl font-bold uppercase tracking-widest text-sm transition-all ${
                  isSuccess 
                    ? "bg-green-500 text-white" 
                    : "bg-white text-black hover:bg-neutral-200"
                }`}
              >
                {isSubmitting ? "Sending..." : isSuccess ? "Message Sent!" : "Submit Inquiry"}
              </button>
            </form>
          </ScrollReveal>

        </div>
      </div>
    </div>
  );
}
