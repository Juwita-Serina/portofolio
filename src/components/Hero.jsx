import TextType from '../components/TextJalan';
import { FaInstagram, FaFacebook, FaGithub, FaYoutube } from "react-icons/fa";

export default function Hero() {
  return (
    <section className="hero min-h-[80vh] bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 rounded-box transition-all duration-700">
      <div className="hero-content flex-col md:flex-row-reverse gap-8">
        {/* Bagian Foto + Sosmed */}
        <div className="flex flex-col items-center">
          <img
            src="/foto.jpg"
            alt="Foto Juwita"
            className="max-w-60 rounded-xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
          />
          {/* Sosmed di bawah foto */}
          <div className="flex gap-5 mt-5">
            <a href="https://instagram.com/juwitaserina.p" target="_blank" rel="noreferrer" className="hover:text-pink-500 transition-colors">
              <FaInstagram size={28} className="hover:scale-110 transition-transform duration-300" />
            </a>
            <a href="https://youtube.com/@juwiietc?si=PmJAXqXbifHn4Wej" target="_blank" rel="noreferrer" className="hover:text-red-600 transition-colors">
              <FaYoutube size={28} className="hover:scale-110 transition-transform duration-300" />
            </a>
            <a href="https://github.com/Juwita-Serina" target="_blank" rel="noreferrer" className="hover:text-gray-900 transition-colors">
              <FaGithub size={28} className="hover:scale-110 transition-transform duration-300" />
            </a>
          </div>
        </div>

        {/* Bagian Teks */}
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold text-indigo-900 mb-2">Halo, Aku Juwita</h1>
          <p className="text-3xl md:text-4xl font-semibold text-purple-700 mb-4">Serina Putri</p>
          
          <p className="py-6 text-indigo-600 text-lg md:text-xl">
            <TextType
              text={[
                "Salam kenal, ya!",
                "Instagramku @juwitaserina.p",
                "Belajar, Berkarya, Berkembang"
              ]}
              typingSpeed={75}
              pauseDuration={1500}
              showCursor={true}
              cursorCharacter="|"
            />
          </p>

          <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 text-center">
            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md transition">
              <p className="font-bold text-indigo-600">🎨 Canva</p>
              <p className="text-sm text-gray-500">Desain grafis kreatif</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md transition">
              <p className="font-bold text-purple-600">💻 HTML, CSS, dan JS</p>
              <p className="text-sm text-gray-500">Frontend interaktif</p>
            </div>
            <div className="p-4 bg-white rounded-xl shadow hover:shadow-md transition">
              <p className="font-bold text-blue-600">✂️ Video Editing</p>
              <p className="text-sm text-gray-500">Konten visual menarik</p>
            </div>
          </div>

          <a href="/about" className="btn btn-primary shadow-lg hover:shadow-xl transition-all duration-300 mt-4">
            Kenal Lebih Lanjut
          </a>
        </div>
      </div>
    </section>
  );
}
