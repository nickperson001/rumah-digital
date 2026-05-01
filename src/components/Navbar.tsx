import { useState, useEffect } from "react";
import { Terminal } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-black/70 backdrop-blur-lg border-b border-white/10 py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2 text-white group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:shadow-cyan-500/50 transition-all">
            <Terminal size={20} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Rumah <span className="text-cyan-400">digital.</span></span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
          <a href="#layanan" className="hover:text-white transition-colors">Layanan</a>
          <a href="#portfolio" className="hover:text-white transition-colors">Portofolio</a>
          <a href="#testimoni" className="hover:text-white transition-colors">Testimoni</a>
          <a href="#kontak" className="hover:text-white transition-colors">Kontak</a>
        </div>

        <a
          href="https://wa.me/6283121376756"
          target="_blank"
          rel="noreferrer"
          className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/10 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-all backdrop-blur-md"
        >
          Hubungi Kami
        </a>
      </div>
    </nav>
  );
}
