import { Section } from "./Section";
import { MessageSquare, Mail, Phone, MapPin } from "lucide-react";

export function Contact() {
  return (
    <Section id="kontak">
      <div className="glass rounded-3xl p-8 md:p-16 relative overflow-hidden card-3d-shadow">
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Mulai Digitalisasi Sekarang.</h2>
            <p className="text-neutral-400 mb-8 max-w-md text-lg">
              Konsultasikan kebutuhan website atau aplikasi Anda kepada kami. Kami siap mewujudkan visi digital Anda.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-neutral-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                  <Phone size={20} className="text-cyan-400"/>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">Telepon / WhatsApp</p>
                  <p className="font-medium">0831-2137-6756</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-neutral-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                  <Mail size={20} className="text-blue-400"/>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">Email</p>
                  <p className="font-medium">hello@rumahdigital.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-neutral-300">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center">
                  <MapPin size={20} className="text-emerald-400"/>
                </div>
                <div>
                  <p className="text-sm text-neutral-500">Lokasi</p>
                  <p className="font-medium">Cirebon, Jawa Barat</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-black/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl flex flex-col justify-center items-center text-center">
            <MessageSquare size={48} className="text-cyan-400 mb-6" />
            <h3 className="text-2xl font-bold mb-4">Butuh Bantuan Cepat?</h3>
            <p className="text-neutral-400 mb-8">
              Tim support kami selalu siap membalas pesan WhatsApp Anda dalam hitungan menit untuk membahas keperluan UI 3D modern atau project lainnya.
            </p>
            <a
              href="https://wa.me/6283121376756"
              target="_blank"
              rel="noreferrer"
              className="w-full py-4 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/25 transition-all transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2"
            >
              <MessageSquare size={20} />
              Chat via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}
