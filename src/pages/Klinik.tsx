import { motion } from "motion/react";
import { HeartPulse, Calendar, Phone, Activity, Search, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Klinik() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-rose-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-rose-100 py-3">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="/" className="text-xl font-bold font-display text-slate-900 flex items-center gap-2">
            <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center">
              <HeartPulse className="w-6 h-6" />
            </div>
            Medika Sehat
          </Link>
          <div className="hidden md:flex gap-6 font-medium text-slate-600 text-sm">
            <a href="#" className="hover:text-rose-600 transition-colors">Layanan Medis</a>
            <a href="#" className="hover:text-rose-600 transition-colors">Jadwal Dokter</a>
            <a href="#" className="hover:text-rose-600 transition-colors">Artikel Kesehatan</a>
          </div>
          <button className="bg-rose-600 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-rose-700 hover:shadow-lg hover:shadow-rose-600/20 transition-all">
            Buat Janji Temu
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-50 rounded-full blur-[100px] pointer-events-none -translate-y-1/2" />
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-rose-100 text-rose-700 rounded-lg text-xs font-bold mb-6">
              <Activity size={14} /> Klinik Kesehatan Modern 24/7
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-6 text-slate-900">
              Kesehatan Anda Adalah <span className="text-rose-600 relative">Prioritas Kami
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-rose-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            <p className="text-slate-600 mb-8 max-w-lg leading-relaxed">
              Fasilitas medis terlengkap dengan tenaga dokter ahli berpengalaman. Kami hadir memberikan pelayanan prima untuk Anda dan keluarga.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
               <button className="bg-slate-900 text-white px-6 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition shadow-[0_10px_20px_-10px_rgba(0,0,0,0.3)]">
                 <Calendar size={18} /> Booking Online
               </button>
               <button className="bg-white border-2 border-slate-200 text-slate-800 px-6 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:border-slate-300 transition">
                 <Phone size={18} /> Hubungi Darurat
               </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-[6px] border-white z-10 w-full aspect-square md:aspect-auto md:h-[500px]">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" alt="Clinic Facility" className="w-full h-full object-cover" />
            </div>

            {/* Floating UI Elements */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-8 top-1/4 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-slate-100"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                <Search size={20} />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Cari Dokter</p>
                <p className="text-sm font-bold text-slate-900">Spesialis Anak</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-4 bottom-1/4 bg-white p-4 rounded-2xl shadow-xl z-20 border border-slate-100 max-w-[200px]"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-bold text-slate-900">Dr. Sarah Wijaya</p>
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              </div>
              <p className="text-xs text-slate-500 mb-3">Tersedia hari ini 14:00</p>
              <button className="w-full bg-rose-50 text-rose-600 text-xs py-1.5 rounded-lg font-semibold hover:bg-rose-100">Pilih Jadwal</button>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Services Grid */}
      <section className="py-16 px-6 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
             <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Layanan Unggulan Kami</h2>
             <p className="text-slate-600 max-w-2xl mx-auto">Didukung teknologi medis terkini dan tim medis profesional, siap menangani berbagai kebutuhan kesehatan.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {['Poli Umum & Spesialis', 'Laboratorium Klinik', 'Instalasi Gawat Darurat (24 Jam)', 'Apotek Lengkap', 'Medical Check Up', 'Layanan Home Care'].map((service, i) => (
              <div key={i} className="p-6 rounded-2xl border border-slate-100 hover:border-rose-200 hover:shadow-lg transition-all group lg:min-h-[160px] flex flex-col justify-between cursor-pointer">
                <h3 className="font-bold text-slate-900 text-lg group-hover:text-rose-600 transition-colors">{service}</h3>
                <div className="flex justify-end mt-4">
                  <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-colors">
                    <ChevronRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities / Quick info */}
      <section className="py-16 px-6 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
             <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400 mb-6 font-bold text-2xl">
                👨‍⚕️
             </div>
             <h3 className="text-xl font-bold mb-3">Tim Dokter Spesialis</h3>
             <p className="text-slate-400">Puluhan dokter spesialis berpengalaman siap melayani dengan empati dan keramahan.</p>
          </div>
          <div className="flex flex-col items-center md:items-start">
             <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400 mb-6 font-bold text-2xl">
                🏥
             </div>
             <h3 className="text-xl font-bold mb-3">Peralatan Modern</h3>
             <p className="text-slate-400">Klinik kami dilengkapi dengan fasilitas diagnostik canggih dan alat medis berstandar internasional.</p>
          </div>
          <div className="flex flex-col items-center md:items-start">
             <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-400 mb-6 font-bold text-2xl">
                ⏱️
             </div>
             <h3 className="text-xl font-bold mb-3">Buka 24 Jam</h3>
             <p className="text-slate-400">Layanan gawat darurat dan apotek beroperasi sepanjang waktu, kapanpun Anda butuhkan.</p>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-slate-200 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
           <div className="md:col-span-2">
              <Link to="/" className="text-xl font-bold font-display text-slate-900 flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-rose-100 text-rose-600 rounded-lg flex items-center justify-center">
                  <HeartPulse className="w-5 h-5" />
                </div>
                Medika Sehat
              </Link>
              <p className="text-slate-500 max-w-sm text-sm leading-relaxed">Pusat layanan kesehatan keluarga terpadu di Cirebon yang mengutamakan keamanan dan kenyamanan pasien.</p>
           </div>
           <div>
             <h4 className="font-bold text-slate-800 mb-4 text-sm">Informasi Medis</h4>
             <ul className="space-y-3 text-slate-500 text-sm">
                <li>Cari Dokter</li>
                <li>Jadwal Praktik</li>
                <li>Fasilitas & Layanan</li>
             </ul>
           </div>
           <div>
             <h4 className="font-bold text-slate-800 mb-4 text-sm">Kontak Kami</h4>
             <ul className="space-y-3 text-slate-500 text-sm">
                <li>Jl. Pemuda No.12, Cirebon</li>
                <li>(0231) 201xxx</li>
                <li>CS WhatsApp (24 Jam)</li>
             </ul>
           </div>
        </div>
        
        <div className="border-t border-slate-100 max-w-7xl mx-auto px-6 pt-8 mt-8 text-center text-slate-500 text-sm">
          <p className="mb-4">&copy; 2026 Klinik Medika Sehat. Demo Subdomain by Rumah Digital.</p>
          <Link to="/" className="text-rose-600 hover:text-rose-700 font-medium font-display text-base">Kembali ke Portofolio Utama</Link>
        </div>
      </footer>
    </div>
  );
}
