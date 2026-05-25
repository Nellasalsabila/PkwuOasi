import { motion } from 'framer-motion';
import {  Mail, Phone, MapPin } from 'lucide-react';
import { GradientText } from './GradientText';

const quickLinks = [
  { label: 'Beranda', href: '#hero' },
  { label: 'Fitur', href: '#solution' },
  { label: 'Cara Kerja', href: '#how-it-works' },
  { label: 'Manfaat', href: '#benefits' },
  { label: 'Marketplace', href: '#marketplace' },
];


export function Footer() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-black border-t border-white/10">
      <div className="max-w-[1280px] mx-auto px-[5%] py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <motion.a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="inline-block text-2xl font-bold mb-4"
              whileHover={{ scale: 1.05 }}
            >
              <GradientText className="text-2xl font-bold">OASI</GradientText>
            </motion.a>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Solusi cerdas untuk daur ulang sampah botol plastik dengan AI, 
              sistem reward, dan marketplace terintegrasi.
            </p>
            {/* Social Links */}
            
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Menu</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/60 hover:text-[#8729ff] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">Kontak</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@oasi.com"
                  className="flex items-center gap-3 text-white/60 hover:text-[#8729ff] transition-colors text-sm"
                >
                  <Mail size={18} className="text-[#8729ff]" />
                  hello@oasi.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+6281234567890"
                  className="flex items-center gap-3 text-white/60 hover:text-[#8729ff] transition-colors text-sm"
                >
                  <Phone size={18} className="text-[#8729ff]" />
                  +62 812-3456-7890
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/60 text-sm">
                  <MapPin size={18} className="text-[#8729ff] flex-shrink-0 mt-0.5" />
                  <span>
                    SMK Telkom<br />
                    Malang, Indonesia
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold mb-6">Newsletter</h4>
            <p className="text-white/60 text-sm mb-4">
              Dapatkan update terbaru tentang OASI dan tips daur ulang.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email kamu"
                className="flex-1 px-4 py-3 rounded-full bg-white/5 border border-white/10 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-[#8729ff]/50 transition-colors"
              />
              <motion.button
                type="submit"
                className="px-5 py-3 rounded-full bg-[#8729ff] text-white text-sm font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2025 OASI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-white/40 hover:text-white/60 transition-colors">
              Kebijakan Privasi
            </a>
            <a href="#" className="text-white/40 hover:text-white/60 transition-colors">
              Syarat & Ketentuan
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}