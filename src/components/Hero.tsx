import { motion } from "motion/react";
import { ArrowRight, Code, Terminal } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden px-6 pt-20">
      {/* Background gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 text-sm font-medium text-cyan-300"
        >
          <Terminal size={16} />
          <span>Selamat Datang di Rumah Digital.</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6"
        >
          Bangun Bisnis Anda dengan <br className="hidden md:block" />
          <span className="text-gradient">Website & Aplikasi Modern</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-6 text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10"
        >
          Kami membantu UMKM, startup, dan perusahaan untuk go-digital dengan desain 3D yang premium, mewah, dan berperforma tinggi.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="https://wa.me/6283121376756"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 bg-white text-black px-8 py-4 rounded-xl font-semibold hover:scale-105 active:scale-95 transition-all w-full sm:w-auto justify-center"
          >
            Konsultasi Gratis <ArrowRight size={18} />
          </a>
          <a
            href="#portfolio"
            className="flex items-center gap-2 glass glass-hover px-8 py-4 rounded-xl font-semibold text-white hover:scale-105 active:scale-95 transition-all w-full sm:w-auto justify-center"
          >
            <Code size={18} /> Lihat Portofolio
          </a>
        </motion.div>
      </div>

      {/* Decorative 3D Elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-20 left-10 md:left-20 w-24 h-24 glass rounded-2xl flex items-center justify-center opacity-50 hidden md:flex backdrop-blur-2xl card-3d-shadow"
      >
        <Code size={40} className="text-cyan-400" />
      </motion.div>
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-40 right-10 md:right-20 w-32 h-32 glass rounded-full flex items-center justify-center opacity-50 hidden md:flex backdrop-blur-2xl card-3d-shadow"
      >
        <Terminal size={48} className="text-blue-400" />
      </motion.div>
    </section>
  );
}
