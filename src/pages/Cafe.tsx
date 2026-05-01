import { motion } from "motion/react";
import { Coffee, MapPin, Clock, ArrowRight, Star, Leaf, Navigation } from "lucide-react";
import { Link } from "react-router-dom";

export default function Cafe() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-amber-950 font-sans selection:bg-amber-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/60 backdrop-blur-md border-b border-amber-100 py-4">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold font-serif text-amber-700 flex items-center gap-2">
            <Coffee className="w-8 h-8" />
            Kopi Senja.
          </Link>
          <div className="hidden md:flex gap-8 font-medium text-amber-800/70">
            <a href="#" className="hover:text-amber-700 transition-colors">Menu</a>
            <a href="#" className="hover:text-amber-700 transition-colors">Fasilitas</a>
            <a href="#" className="hover:text-amber-700 transition-colors">Tentang Kami</a>
          </div>
          <button className="bg-amber-600 text-white px-6 py-2 rounded-xl font-semibold hover:bg-amber-700 shadow-lg shadow-amber-600/20 transition-all transform hover:-translate-y-0.5">
            Reservasi
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Soft blob backgrounds */}
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-orange-200/40 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-40 -left-20 w-[400px] h-[400px] bg-amber-200/40 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center md:text-left"
          >
            <h1 className="text-6xl md:text-8xl font-serif font-bold leading-[1.1] mb-6 text-amber-900">
              Awali Hari <br />
              <span className="text-amber-600 italic">Lebih Manis</span>
            </h1>
            <p className="text-lg text-amber-800/80 mb-8 max-w-md mx-auto md:mx-0 leading-relaxed">
              Kopi premium dari biji pilihan Nusantara, diseduh sepenuh hati untuk menemani setiap cerita Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="bg-amber-900 text-amber-50 px-8 py-4 rounded-xl font-semibold hover:bg-amber-800 transition-all flex items-center justify-center gap-2 shadow-xl shadow-amber-900/20">
                Lihat Menu <ArrowRight size={20} />
              </button>
            </div>
            
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-8 font-medium text-amber-900/60">
              <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-xl border border-amber-200/50">
                <Clock size={18} className="text-amber-600" />
                08:00 - 22:00
              </div>
              <div className="flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-xl border border-amber-200/50">
                <MapPin size={18} className="text-amber-600" />
                Jl. Cirebon Raya
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            {/* Main Hero Image */}
            <div className="relative z-10 w-full aspect-[4/5] rounded-[40px] overflow-hidden shadow-[0_40px_80px_-20px_rgba(180,83,9,0.3)] border-4 border-white/50">
               <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1000&auto=format&fit=crop&q=80" alt="Cafe interior" className="w-full h-full object-cover" />
            </div>

            {/* 3D Floating Elements */}
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-12 top-1/4 w-40 p-4 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white z-20"
            >
              <img src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&auto=format&fit=crop&q=80" alt="Coffee" className="w-full h-24 object-cover rounded-xl mb-3" />
              <h3 className="font-bold text-amber-900 text-sm">Latte Art</h3>
              <p className="text-amber-600 font-semibold text-sm">Rp 35.000</p>
            </motion.div>

            <motion.div
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-8 bottom-1/4 p-4 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-white z-20 flex items-center gap-3"
            >
              <Star className="text-amber-500 fill-amber-500" size={24} />
              <div>
                <p className="font-bold text-amber-900 leading-tight">Terfavorit</p>
                <p className="text-amber-600 text-xs">Di Cirebon</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Featured Menu */}
      <section className="py-24 px-6 bg-amber-50/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-amber-600 font-bold tracking-widest text-sm uppercase mb-2 block">Cita Rasa Terbaik</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-amber-900">Menu Rekomendasi</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { name: "Senja Signature Art", desc: "Kopi susu gula aren dengan foam lembut.", price: "Rp 35.000", img: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400&auto=format&fit=crop&q=80" },
              { name: "Matcha Latte", desc: "Teh hijau premium dengan paduan susu segar.", price: "Rp 38.000", img: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?w=400&auto=format&fit=crop&q=80" },
              { name: "Caramel Macchiato", desc: "Espresso dengan sirup karamel spesial.", price: "Rp 42.000", img: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&auto=format&fit=crop&q=80" },
              { name: "Croissant Butter", desc: "Pastry renyah dengan mentega asli pilihan.", price: "Rp 28.000", img: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop&q=80" }
            ].map((menu, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl p-4 shadow-[0_10px_30px_-15px_rgba(180,83,9,0.1)] border border-amber-100 group"
              >
                <div className="w-full h-48 rounded-2xl overflow-hidden mb-4 relative">
                  <img src={menu.img} alt={menu.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-amber-800 text-sm font-bold shadow-sm">
                    {menu.price}
                  </div>
                </div>
                <h3 className="text-xl font-bold font-serif text-amber-900 mb-2">{menu.name}</h3>
                <p className="text-amber-700/70 text-sm">{menu.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience/Features Section */}
      <section className="py-24 px-6 bg-amber-900 text-amber-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-800 rounded-full blur-[100px] -translate-y-1/2 opacity-50" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-900 rounded-full blur-[100px] translate-y-1/2 opacity-50" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">Lebih Dari Sekadar Tempat Ngopi</h2>
            <p className="text-amber-200/80 text-lg mb-8 leading-relaxed">
              Kami merancang ruang yang nyaman untuk produktivitas Anda. Dengan koneksi internet super cepat dan suasana yang tenang, Kopi Senja tempat sempurna untuk bekerja atau bersantai.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-800 rounded-lg flex items-center justify-center">
                  <Leaf className="text-amber-400 w-5 h-5" />
                </div>
                <span className="font-medium text-lg text-amber-100">Biji Kopi Organik Pilihan</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-800 rounded-lg flex items-center justify-center">
                  <Navigation className="text-amber-400 w-5 h-5" />
                </div>
                <span className="font-medium text-lg text-amber-100">Wi-Fi Cepat (Up to 100 Mbps)</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-800 rounded-lg flex items-center justify-center">
                  <Coffee className="text-amber-400 w-5 h-5" />
                </div>
                <span className="font-medium text-lg text-amber-100">Stopkontak Di Setiap Meja</span>
              </li>
            </ul>
          </div>
          <div className="relative">
             <div className="grid grid-cols-2 gap-4">
                 <img src="https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?w=400&auto=format&fit=crop&q=80" alt="Cafe mood" className="rounded-3xl w-full h-64 object-cover mt-10 shadow-2xl" />
                 <img src="https://images.unsplash.com/photo-1525648199074-bee30ba3d027?w=400&auto=format&fit=crop&q=80" alt="Coffee beans" className="rounded-3xl w-full h-64 object-cover shadow-2xl" />
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FFFDF9] border-t border-amber-100 pt-16 pb-8 text-center md:text-left relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
           <div className="md:col-span-2">
              <Link to="/" className="text-2xl font-bold font-serif text-amber-900 flex items-center justify-center md:justify-start gap-2 mb-4">
                <Coffee className="w-6 h-6" />
                Kopi Senja.
              </Link>
              <p className="text-amber-800/70 max-w-sm mx-auto md:mx-0">Menyajikan secangkir kehangatan di tengah hiruk pikuk kota. Tempat Anda menemukan cerita.</p>
           </div>
           <div>
             <h4 className="font-bold text-amber-900 mb-4">Menu Cabang</h4>
             <ul className="space-y-2 text-amber-800/70">
               <li>Cirebon Pusat</li>
               <li>Bandung (Coming Soon)</li>
             </ul>
           </div>
           <div>
             <h4 className="font-bold text-amber-900 mb-4">Sosial Media</h4>
             <ul className="space-y-2 text-amber-800/70">
               <li>Instagram: @kopisenja_id</li>
               <li>TikTok: @kopisenja.official</li>
             </ul>
           </div>
        </div>
        <div className="border-t border-amber-100 mt-8 pt-8 text-amber-800/50 text-sm text-center">
          <p>&copy; 2026 Kopi Senja. Demo Subdomain by Rumah Digital.</p>
          <Link to="/" className="text-amber-600 hover:text-amber-800 font-medium mt-2 inline-block">Kembali ke Portofolio Utama</Link>
        </div>
      </footer>
    </div>
  );
}
