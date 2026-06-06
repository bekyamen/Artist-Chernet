import { artistData } from "@/data/artist";
import { Camera, MessageCircle, Video, Briefcase, Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black py-16 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-white/[0.02] blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          <div className="flex flex-col gap-4">
            <h3 className="text-3xl font-bold tracking-tighter uppercase">{artistData.fullName}</h3>
            <p className="text-neutral-400 max-w-sm">
              {artistData.subtitle}
            </p>
          </div>
          
          <div className="flex flex-col gap-4 md:items-center">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-neutral-500">Navigation</h4>
            <div className="flex flex-col gap-2 md:items-center">
              <Link href="/about" className="text-neutral-300 hover:text-white transition-colors">About</Link>
              <Link href="/portfolio" className="text-neutral-300 hover:text-white transition-colors">Portfolio</Link>
              <Link href="/events" className="text-neutral-300 hover:text-white transition-colors">Events</Link>
              <Link href="/contact" className="text-neutral-300 hover:text-white transition-colors">Contact</Link>
            </div>
          </div>

          <div className="flex flex-col gap-4 md:items-end">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-neutral-500">Connect</h4>
            <div className="flex gap-4">
              <a href={artistData.socials.instagram} target="_blank" rel="noreferrer" className="p-2 glass rounded-full hover:bg-white hover:text-black transition-all">
                <Camera size={20} />
              </a>
              <a href={artistData.socials.twitter} target="_blank" rel="noreferrer" className="p-2 glass rounded-full hover:bg-white hover:text-black transition-all">
                <MessageCircle size={20} />
              </a>
              <a href={artistData.socials.youtube} target="_blank" rel="noreferrer" className="p-2 glass rounded-full hover:bg-white hover:text-black transition-all">
                <Video size={20} />
              </a>
              <a href={artistData.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 glass rounded-full hover:bg-white hover:text-black transition-all">
                <Briefcase size={20} />
              </a>
              <a href={`mailto:${artistData.email}`} className="p-2 glass rounded-full hover:bg-white hover:text-black transition-all">
                <Mail size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-600 font-medium tracking-wide">
          <p>&copy; {currentYear} {artistData.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-neutral-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-neutral-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
