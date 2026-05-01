import { motion } from "motion/react";
import { Section } from "./Section";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmad Fauzi",
    role: "Owner Kopi Senja",
    content: "Website dari Rumah Digital membuat kafe kami terlihat lebih profesional. Orderan online meningkat tajam karena UI yang sangat mudah digunakan oleh pelanggan.",
    rating: 5
  },
  {
    name: "Siti Rahma",
    role: "Founder Nusantara Travel",
    content: "Desain sistem booking dan company profilnya sangat mewah dan modern. Tim Rumah Digital sangat mengerti kebutuhan bisnis travel kekinian.",
    rating: 5
  },
  {
    name: "Budi Santoso",
    role: "Pemilik Kelontong Maju",
    content: "Awalnya ragu UMKM butuh website, tapi setelah pakai e-katalog dari mereka, saya jadi mudah share barang ke grup WA. Tampilan sangat premium!",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <Section id="testimoni">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Apa Kata Mereka?</h2>
        <p className="text-neutral-400 max-w-2xl mx-auto">
          Ratusan klien telah mempercayakan transformasi digital mereka kepada Rumah Digital.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testi, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className="glass glass-hover p-8 rounded-2xl relative"
          >
            <Quote className="text-cyan-500/20 w-12 h-12 absolute top-6 right-6" />
            
            <div className="flex gap-1 mb-6">
              {[...Array(testi.rating)].map((_, idx) => (
                <Star key={idx} size={18} className="fill-amber-400 text-amber-400" />
              ))}
            </div>

            <p className="text-neutral-300 leading-relaxed mb-8 italic">
              "{testi.content}"
            </p>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {testi.name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-white">{testi.name}</h4>
                <p className="text-sm text-neutral-400">{testi.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
