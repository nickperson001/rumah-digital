import { motion } from "motion/react";
import { Section } from "./Section";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const MotionLink = motion.create(Link);

const projects = [
  {
    title: "Nusantara Explorer",
    category: "Travel Agent",
    domain: "rumahdigital.com/travel",
    route: "/travel",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&auto=format&fit=crop&q=80",
    color: "from-blue-500/20 to-transparent"
  },
  {
    title: "Kopi Senja",
    category: "Cafe & Resto",
    domain: "rumahdigital.com/cafe",
    route: "/cafe",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=80",
    color: "from-amber-500/20 to-transparent"
  },
  {
    title: "Toko Sembako Maju",
    category: "UMKM Retail",
    domain: "rumahdigital.com/shop",
    route: "/shop",
    image: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800&auto=format&fit=crop&q=80",
    color: "from-emerald-500/20 to-transparent"
  },
  {
    title: "Klinik Medika Sehat",
    category: "Layanan Kesehatan",
    domain: "rumahdigital.com/klinik",
    route: "/klinik",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&auto=format&fit=crop&q=80",
    color: "from-rose-500/20 to-transparent"
  }
];

export function Portfolio() {
  return (
    <Section id="portfolio" className="bg-neutral-900/20 rounded-3xl my-10 border border-white/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 relative z-10">
        <div>
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Karya Terbaik Kami</h2>
          <p className="text-neutral-400 max-w-xl">
            Jelajahi berbagai website dan aplikasi dari sub-domain kami yang didesain khusus untuk meningkatkan penjualan UMKM.
          </p>
        </div>
        <a href="https://wa.me/6283121376756" className="inline-flex flex-shrink-0 items-center gap-2 text-cyan-400 hover:text-cyan-300 font-medium group">
          Mulai Project Anda 
          <ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
        {projects.map((project, index) => (
          <MotionLink
            to={project.route}
            key={index}
            whileHover={{ y: -12, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="group relative rounded-2xl overflow-hidden glass border border-white/10 card-3d-shadow h-[400px] block"
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110 opacity-50 group-hover:opacity-80"
              />
              <div className={`absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent transition-opacity duration-700 group-hover:opacity-80`} />
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} transition-opacity duration-700`} />
            </div>

            {/* Content overlay */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <div className="translate-y-12 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <p className="text-cyan-400 font-medium text-sm mb-2 uppercase tracking-wider drop-shadow-md">{project.category}</p>
                <h3 className="text-2xl md:text-3xl font-display font-bold text-white mb-4 drop-shadow-lg">{project.title}</h3>
                
                <div className="flex items-center gap-2 bg-gradient-to-r from-cyan-500/90 to-blue-500/90 backdrop-blur-md px-5 py-2.5 rounded-xl border border-white/30 w-max opacity-0 group-hover:opacity-100 transition-all duration-500 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                  <ExternalLink size={16} className="text-white" />
                  <span className="text-sm font-semibold text-white">{project.domain}</span>
                </div>
              </div>
            </div>
          </MotionLink>
        ))}
      </div>
    </Section>
  );
}
