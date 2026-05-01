import { motion } from "motion/react";
import { Section } from "./Section";
import { Laptop, Smartphone, Palette, Rocket } from "lucide-react";

const services = [
  {
    title: "Pembuatan Website",
    description: "Website company profile, e-commerce, hingga landing page interaktif dengan performa super cepat.",
    icon: <Laptop size={32} className="text-cyan-400" />,
  },
  {
    title: "Pengembangan Aplikasi",
    description: "Aplikasi mobile (Android & iOS) dan web app kustom yang disesuaikan dengan kebutuhan bisnis Anda.",
    icon: <Smartphone size={32} className="text-blue-400" />,
  },
  {
    title: "UI/UX Design",
    description: "Desain antarmuka modern, estetik, dan mudah digunakan untuk memberikan pengalaman terbaik bagi pengguna.",
    icon: <Palette size={32} className="text-purple-400" />,
  },
  {
    title: "SEO & Optimasi",
    description: "Tingkatkan peringkat pencarian di Google dan hadir ke lebih banyak calon pelanggan secara organik.",
    icon: <Rocket size={32} className="text-emerald-400" />,
  },
];

export function Services() {
  return (
    <Section id="layanan">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Layanan Kami</h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          Solusi digital end-to-end untuk mentransformasi bisnis UMKM dan perusahaan Anda menuju ke era modern.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((service, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass glass-hover p-8 rounded-2xl relative overflow-hidden group card-3d-shadow flex flex-col items-start"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            <div className="p-4 bg-white/5 rounded-xl mb-6 shadow-inner border border-white/5">
              {service.icon}
            </div>
            <h3 className="text-xl font-display font-bold mb-3">{service.title}</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
