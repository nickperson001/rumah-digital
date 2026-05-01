import { motion } from "motion/react";
import { Store, ShoppingCart, Search, Star, Tag, Smartphone } from "lucide-react";
import { Link } from "react-router-dom";

export default function Shop() {
  return (
    <div className="min-h-screen bg-[#F4F9F7] text-slate-800 font-sans selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-emerald-100 py-4">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold font-display text-emerald-700 flex items-center gap-2 tracking-tight">
            <Store className="w-7 h-7" />
            Toko Maju.
          </Link>
          
          <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
            <input type="text" placeholder="Cari Sembako, Sayur, Buah..." className="w-full bg-emerald-50/50 border border-emerald-100 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50" />
            <Search className="w-5 h-5 text-emerald-600/50 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-emerald-800 hover:bg-emerald-100 rounded-full transition-colors">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">3</span>
            </button>
            <button className="hidden sm:block bg-emerald-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-emerald-700 transition-all text-sm">
              Masuk
            </button>
          </div>
        </div>
      </nav>

      {/* Hero / Promo Section */}
      <header className="pt-28 pb-12 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-r from-emerald-500 to-teal-400 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-[0_20px_50px_-15px_rgba(16,185,129,0.4)]"
          >
            {/* abstract shapes */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            
            <div className="relative z-10 max-w-2xl">
              <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-white/30">Promo Spesial</span>
              <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Belanja Kebutuhan Harian, Langsung Antar!</h1>
              <p className="text-emerald-50 mb-8 text-lg">Diskon hingga 50% untuk produk segar pilihan hari ini. Gratis ongkir se-Cirebon.</p>
              <button className="bg-white text-emerald-700 px-8 py-3 rounded-full font-bold hover:shadow-lg hover:scale-105 transition-all w-max inline-flex items-center gap-2">
                Lihat Katalog Promosi <Tag size={18} />
              </button>
            </div>

            {/* 3D Product Float */}
            <motion.div 
               animate={{ y: [-5, 5, -5] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="hidden border-4 border-white lg:flex absolute right-12 top-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full items-center justify-center shadow-2xl p-4 overflow-hidden"
            >
              <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400" alt="Fresh grocieries" className="w-full h-full object-cover rounded-full" />
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* Featured Categories */}
      <section className="py-8 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold font-display text-slate-900 mb-6">Kategori Pilihan</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[
              { name: "Sayur & Buah", img: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&q=80&w=200", color: "bg-green-100" },
              { name: "Beras & Biji", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=200", color: "bg-amber-100" },
              { name: "Daging & Ikan", img: "https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&q=80&w=200", color: "bg-rose-100" },
              { name: "Kebutuhan Dapur", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=200", color: "bg-blue-100" },
            ].map((cat, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className={`${cat.color} rounded-2xl p-4 flex flex-col items-center justify-center gap-3 cursor-pointer border border-white/50 shadow-sm hover:shadow-md transition-all`}
              >
                <div className="w-16 h-16 rounded-full bg-white shadow-sm overflow-hidden p-1">
                  <img src={cat.img} alt={cat.name} className="w-full h-full object-cover rounded-full" />
                </div>
                <span className="font-semibold text-slate-800 text-sm text-center">{cat.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Best Selling Products */}
      <section className="py-12 px-6 bg-white border-t border-emerald-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold font-display text-slate-900">Produk Terlaris</h2>
            <a href="#" className="text-emerald-600 font-semibold hover:underline text-sm">Lihat Semua</a>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { name: "Beras Pandan Wangi 5kg", category: "Sembako", price: "Rp 75.000", discount: "Rp 85.000", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=300" },
              { name: "Minyak Goreng Pilihan 2L", category: "Sembako", price: "Rp 32.000", discount: "Rp 35.000", img: "https://images.unsplash.com/photo-1628156108174-8b6375eb0280?auto=format&fit=crop&q=80&w=300" },
              { name: "Telur Ayam Negeri 1kg", category: "Protein", price: "Rp 26.000", discount: null, img: "https://images.unsplash.com/photo-1506976773554-4f05fd4a46da?auto=format&fit=crop&q=80&w=300" },
              { name: "Tomat Merah Segar 500g", category: "Sayuran", price: "Rp 8.000", discount: "Rp 12.000", img: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=300" }
            ].map((product, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 border border-emerald-100 hover:shadow-lg hover:border-emerald-300 transition-all flex flex-col">
                <div className="w-full h-40 bg-slate-50 rounded-xl mb-4 overflow-hidden relative">
                   {product.discount && (
                     <div className="absolute top-2 left-2 bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">Promo</div>
                   )}
                   <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col flex-1">
                  <p className="text-xs text-slate-500 mb-1">{product.category}</p>
                  <h3 className="font-bold text-slate-800 text-sm md:text-base leading-tight mb-2 line-clamp-2">{product.name}</h3>
                  <div className="mt-auto pt-4 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-emerald-600">{product.price}</p>
                      {product.discount && <p className="text-xs text-slate-400 line-through">{product.discount}</p>}
                    </div>
                    <button className="bg-emerald-100 text-emerald-700 w-8 h-8 rounded-full flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-colors">
                      <ShoppingCart size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Banner App */}
      <section className="py-12 px-6">
         <div className="max-w-7xl mx-auto bg-slate-900 rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-[80px]" />
            <div className="relative z-10">
              <h2 className="text-3xl font-display font-bold mb-4">Belanja Lebih Mudah Via Aplikasi</h2>
              <p className="text-slate-400 mb-6 max-w-md">Download aplikasi Toko Maju sekarang dan nikmati voucher eksklusif pengguna baru senilai Rp 50.000!</p>
              <button className="bg-emerald-500 text-white px-6 py-3 rounded-full font-bold hover:bg-emerald-400 transition flex items-center gap-2">
                <Smartphone size={20}/> Download App
              </button>
            </div>
            <div className="relative z-10 w-full max-w-xs md:mr-12">
               <div className="bg-slate-800 rounded-3xl p-4 border-4 border-slate-700 shadow-2xl transform rotate-3">
                 <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=300" alt="App interface" className="w-full rounded-xl opacity-80" />
               </div>
            </div>
         </div>
      </section>

      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-500">
        <p>&copy; 2026 Toko Sembako Maju. Demo Subdomain by Rumah Digital.</p>
        <Link to="/" className="text-emerald-600 hover:underline mt-2 inline-block font-medium">Kembali ke Portofolio Utama</Link>
      </footer>
    </div>
  );
}
