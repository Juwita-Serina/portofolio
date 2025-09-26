import { Link } from "react-router-dom";
import { FaInstagram, FaGithub, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 text-indigo-900 mt-16 rounded-t-2xl shadow-inner">
      <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Kiri */}
        <div className="text-center md:text-left">
          <h2 className="font-bold text-lg">© {new Date().getFullYear()} Juwita Serina Putri</h2>
          <p className="text-sm text-gray-700"> (‾◡◝) Bismillah aja wes, apa kata Allah.</p>
        </div>

        {/* Tengah: Navigasi */}
        <nav className="flex gap-6 text-sm font-medium">
          <Link className="hover:text-purple-600 transition-colors" to="/">Beranda</Link><span>|</span>
          <Link className="hover:text-purple-600 transition-colors" to="/about">Tentang</Link><span>|</span>
          <Link className="hover:text-purple-600 transition-colors" to="/contact">Kontak</Link>
          
        </nav>

        {/* Kanan: Sosmed */}
        <div className="flex gap-5">
          <a href="https://instagram.com/juwitaserina.p" target="_blank" rel="noreferrer">
            <FaInstagram size={22} className="hover:text-pink-600 transition-transform hover:scale-110" />
          </a>
          <a href="https://github.com/Juwita-Serina" target="_blank" rel="noreferrer">
            <FaGithub size={22} className="hover:text-gray-800 transition-transform hover:scale-110" />
          </a>
          <a href="https://youtube.com/@juwiietc?si=PmJAXqXbifHn4Wej" target="_blank" rel="noreferrer">
            <FaYoutube size={22} className="hover:text-red-600 transition-transform hover:scale-110" />
          </a>
        </div>
      </div>
    </footer>
  );
}
