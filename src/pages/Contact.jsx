'use client';

import { FaInstagram, FaEnvelope, FaPhone, FaYoutube } from "react-icons/fa";

export default function ContactPage() {
  return (
    <section className="py-16 px-6 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Kontak</h2>
        <p className="text-gray-600 text-center mb-12">
          Ingin berkomunikasi lebih lanjut? Jangan ragu untuk menghubungi saya
          melalui form berikut atau lewat sosial media.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          {/* FORM KONTAK */}
          <div className="shadow-md p-6 rounded-lg bg-white">
            <h3 className="text-xl font-bold mb-4">Kirim Pesan</h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Nama Anda"
                className="w-full p-2 border rounded"
                required
              />
              <input
                type="email"
                placeholder="Email Anda"
                className="w-full p-2 border rounded"
                required
              />
              <textarea
                placeholder="Tulis pesan..."
                rows={4}
                className="w-full p-2 border rounded"
                required
              />
              <button
                type="submit"
                className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
              >
                Kirim
              </button>
            </form>
          </div>

          {/* INFO KONTAK */}
          <div className="shadow-md p-6 rounded-lg bg-white">
            <h3 className="text-xl font-bold mb-4">Info Kontak</h3>
            <div className="space-y-4 text-gray-700">
              <p className="flex items-center gap-3">
                <FaEnvelope className="text-gray-500" /> juwitaserina0@gmail.com
              </p>
              <p className="flex items-center gap-3">
                <FaPhone className="text-gray-500" /> +62 823-1584-7363
              </p>
              <p className="flex items-center gap-3">
                <FaInstagram className="text-pink-500" /> @juwitaserina.p
              </p>
              <p className="flex items-center gap-3">
                <FaYoutube className="text-red-600" /> @juwiietc
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
