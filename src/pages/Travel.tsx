import { motion } from "motion/react";
import { MapPin, Calendar, Users, Compass, ArrowRight, Star, ShieldCheck, HeartPulse, Camera } from "lucide-react";
import { Link } from "react-router-dom";

export default function Travel() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-lg border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold font-display text-blue-600 flex items-center gap-2">
            <Compass className="w-6 h-6" />
            Nusantara Explorer
          </Link>
          <div className="hidden md:flex gap-8 font-medium text-slate-600">
            <a href="#" className="hover:text-blue-600 transition-colors">Destinasi</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Paket Tur</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Testimoni</a>
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/30 transition-all transform hover:-translate-y-0.5">
            Booking
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-sky-200/50 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-blue-200/50 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold mb-6 shadow-sm border border-blue-200/50">
              <Compass size={16} /> <span>Jelajahi Indonesia</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6 text-slate-900">
              Temukan <br /> Surga <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-400">Tersembunyi</span>
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
              Kami memandu Anda dalam petualangan premium ke destinasi terbaik di seluruh penjuru Nusantara. Siapkan diri untuk pengalaman tak terlupakan.
            </p>
            <div className="flex bg-white p-2 rounded-2xl shadow-[0_20px_40px_-15px_rgba(37,99,235,0.15)] border border-slate-100 max-w-lg gap-2">
              <div className="flex-1 flex items-center px-4 bg-slate-50 rounded-xl">
                <MapPin className="text-blue-500 mr-2 w-5 h-5" />
                <input type="text" placeholder="Mau ke mana?" className="bg-transparent border-none outline-none w-full text-sm text-slate-800" />
              </div>
              <button className="bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition flex items-center justify-center min-w-[60px]">
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            {/* 3D-like Mockups Image Area */}
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] border-[8px] border-white transform lg:-rotate-2 transition-transform hover:rotate-0 duration-500 group">
              <img src="https://images.unsplash.com/photo-1516483638261-f40889ea6140?auto=format&fit=crop&q=80&w=1000" alt="Bali Temple" className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            
            {/* Floating Glassmorphism Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-10 bottom-20 bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] border border-white z-20 hidden md:flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-500 flex items-center justify-center">
                <Star className="fill-orange-500" size={20} />
              </div>
              <div>
                <p className="font-bold text-slate-900">4.9/5</p>
                <p className="text-xs text-slate-500">Dari 2k+ Turis</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-8 top-20 bg-white/80 backdrop-blur-xl p-4 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.1)] border border-white z-20 hidden md:block"
            >
              <div className="flex -space-x-3 mb-2">
                {[1,2,3].map(i => (
                  <img key={i} src={`https://i.pravatar.cc/100?img=${i}`} alt="user" className="w-8 h-8 rounded-full border-2 border-white" />
                ))}
              </div>
              <p className="text-xs font-semibold text-slate-700">10+ Paket Tur</p>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Why Choose Us */}
      <section className="py-20 px-6 bg-white relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Kenapa Memilih Kami?</h2>
            <p className="text-slate-600">Layanan premium untuk memastikan kenyamanan liburan Anda.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Aman & Terpercaya</h3>
              <p className="text-slate-600 leading-relaxed">Seluruh mitra dan akomodasi kami telah diverifikasi untuk menjamin keamanan dan kenyamanan Anda.</p>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-sky-100 text-sky-600 rounded-2xl flex items-center justify-center mb-6">
                <HeartPulse size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Pelayanan Sepenuh Hati</h3>
              <p className="text-slate-600 leading-relaxed">Tim guide profesional kami siap mendampingi perjalanan Anda seolah sedang bersama keluarga.</p>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <Camera size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-slate-900">Dokumentasi Eksklusif</h3>
              <p className="text-slate-600 leading-relaxed">Setiap momen berharga Anda akan diabadikan oleh fotografer profesional yang ikut dalam tur.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-24 px-6 relative z-10 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">Destinasi Populer</h2>
              <p className="text-slate-600">Pilih surga liburan Anda selanjutnya.</p>
            </div>
            <a href="#" className="hidden md:flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700">
              Lihat Semua <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Raja Ampat", loc: "Papua", price: "Rp 5.5JT", img: "https://images.unsplash.com/photo-1570789210967-2cac24afeb00?w=600&auto=format&fit=crop&q=80" },
              { name: "Gunung Bromo", loc: "Jawa Timur", price: "Rp 1.2JT", img: "https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=600&auto=format&fit=crop&q=80" },
              { name: "Nusa Penida", loc: "Bali", price: "Rp 2.1JT", img: "https://images.unsplash.com/photo-1573790387438-4da905039392?w=600&auto=format&fit=crop&q=80" }
            ].map((dest, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white rounded-3xl overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100 group"
              >
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-blue-600 px-3 py-1 rounded-full text-xs font-bold z-10 shadow-sm">
                    {dest.price}
                  </div>
                  <img src={dest.img} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-slate-500 text-sm mb-2 gap-1">
                    <MapPin size={14} className="text-blue-500" /> {dest.loc}
                  </div>
                  <h3 className="text-xl font-bold font-display text-slate-900 mb-4">{dest.name}</h3>
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <div className="flex gap-4 text-slate-500 text-sm">
                      <span className="flex items-center gap-1"><Calendar size={14}/> 3 Hari</span>
                      <span className="flex items-center gap-1"><Users size={14}/> 2 Orang</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 relative z-10 bg-white">
        <div className="max-w-5xl mx-auto bg-blue-600 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl shadow-blue-600/30">
           <div className="absolute top-[-50%] left-[-10%] w-[500px] h-[500px] bg-blue-500 rounded-full blur-[80px]" />
           <div className="absolute bottom-[-50%] right-[-10%] w-[500px] h-[500px] bg-indigo-500 rounded-full blur-[80px]" />
           
           <div className="relative z-10">
             <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Siap Untuk Petualangan Anda?</h2>
             <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">Tinggalkan rutinitas sejenak, mari jelajahi keajaiban alam Indonesia bersama kami. Dapatkan penawaran menarik khusus pembelian hari ini.</p>
             <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl hover:scale-105 transition-all">
               Hubungi Konsultan Tur
             </button>
           </div>
        </div>
      </section>
      
      {/* Footer minimal */}
      <footer className="bg-slate-900 border-t border-slate-800 py-16 text-center text-slate-400">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 border-b border-slate-800 pb-12">
            <div className="flex items-center gap-2 text-white font-display text-2xl font-bold">
              <Compass className="w-8 h-8 text-blue-500" />
              Nusantara Explorer
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-blue-400 transition-colors">Tentang Kami</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Destinasi</a>
              <a href="#" className="hover:text-blue-400 transition-colors">Syarat & Ketentuan</a>
            </div>
          </div>
          <p>&copy; 2026 Nusantara Explorer. Demo Subdomain by Rumah Digital.</p>
          <Link to="/" className="text-blue-500 hover:text-blue-400 mt-4 inline-block font-medium">Kembali ke Portofolio Utama</Link>
        </div>
      </footer>
    </div>
  );
}
