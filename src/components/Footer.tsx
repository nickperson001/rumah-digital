import { Terminal } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-2">
           <a href="#" className="flex items-center gap-2 text-white mb-6">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
              <Terminal size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">Rumah <span className="text-cyan-400">digital.</span></span>
          </a>
          <p className="text-neutral-400 max-w-sm mb-6">
            Partner andalan terbaik untuk membuat website dan aplikasi modern. Mewujudkan visi digital UMKM Indonesia.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold text-white mb-4">Navigasi</h4>
          <ul className="space-y-3 text-neutral-400 text-sm">
            <li><a href="#layanan" className="hover:text-cyan-400 transition-colors">Layanan</a></li>
            <li><a href="#portfolio" className="hover:text-cyan-400 transition-colors">Portofolio</a></li>
            <li><a href="#testimoni" className="hover:text-cyan-400 transition-colors">Testimoni Klien</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-white mb-4">Legalitas</h4>
          <ul className="space-y-3 text-neutral-400 text-sm">
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Syarat & Ketentuan</a></li>
            <li><a href="#" className="hover:text-cyan-400 transition-colors">Kebijakan Privasi</a></li>
            <li><a href="#kontak" className="hover:text-cyan-400 transition-colors">Bantuan</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-sm text-neutral-500">
        <p>&copy; {new Date().getFullYear()} Rumah Digital. All rights reserved.</p>
        <p className="mt-2 md:mt-0">Built with precision for the modern web.</p>
      </div>
    </footer>
  );
}
