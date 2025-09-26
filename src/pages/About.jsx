import Shuffle from '../components/Shuffle';

export default function About() {
  return (
   <>
     <section id="about" className="mt-6 text-center px-4 md:px-0 mb-16">
      <h2 className="text-2xl md:text-3xl font-bold mb-4 text-indigo-600"><Shuffle
            text="Tentang Aku"
            shuffleDirection="right"
            duration={0.35}
            animationMode="evenodd"
            shuffleTimes={1}
            ease="power3.out"
            stagger={0.03}
            threshold={0.1}
            triggerOnce={true}
            triggerOnHover={true}
            respectReducedMotion={true}
          /></h2>
      <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed text-lg md:text-xl">
        Aku <span className="font-semibold text-purple-700">Juwita Serina Putri</span>, siswi
        <span className="font-semibold text-purple-700"> SMK Negeri 1 Purwosari</span> jurusan 
        <span className="font-semibold text-indigo-500"> Rekayasa Perangkat Lunak</span>.  
        Aku suka mempelajari hal baru, terutama di bidang 
        <span className="text-indigo-500 font-semibold"> desain</span> dan 
        <span className="text-indigo-500 font-semibold"> teknologi</span>.  
        Selain itu, aku juga gemar membaca buku, menulis, dan membuat karya kreatif.  
        Tujuanku adalah terus berkembang dan membagikan karyaku agar bisa bermanfaat bagi banyak orang ✨.
      </p>
    </section>
    

      <div id="features" className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3 mb-12">
        <div className="card bg-base-200">
          <div className="card-body">
            <h3 className="card-title">Tempat / Tanggal Lahir</h3>
            <p>Malang, 17 Januari 2008</p>
          </div>
        </div>
        <div className="card bg-base-200">
          <div className="card-body">
            <h3 className="card-title">Hobi</h3>
            <p>Membaca Buku. (Trilogi Pulang-Pergi, Trilogi Negeri 5 Menara)</p>
          </div>
        </div>
        <div className="card bg-base-200">
          <div className="card-body">
            <h3 className="card-title">Alamat</h3>
            <p>Desa Wonorejo, Lawang, Malang, Jawa Timur</p>
          </div>
        </div>
      </div>

       <div className="w-full h-96">
        <iframe
          title="Lokasi Aku"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4661.715911494277!2d112.65157837553964!3d-7.808125462438873!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7d51aa9e0b397%3A0x5aa8c59822b75260!2s5MR4%2BR65%2C%20Gebuk%20Utara%2C%20RT.08%2FRW.17%2C%20Gemuk%20Utara%2C%20Wonorejo%2C%20Kec.%20Lawang%2C%20Kabupaten%20Malang%2C%20Jawa%20Timur%2065216!5e0!3m2!1sid!2sid!4v1758850269438!5m2!1sid!2sid"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>

      <section id="education" className="mt-16 text-center">
      <h2 className="text-3xl font-bold mb-8 text-purple-600">
        Riwayat Pendidikan
      </h2>

      <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto mb-28">
        
        {/* SMP */}
        <div className="card bg-gradient-to-r from-indigo-100 via-purple-100 to-pink-100 shadow-md hover:shadow-xl transition-all duration-300">
          <div className="card-body">
            <h3 className="card-title text-xl">📗 SMP Negeri 3 Purwodadi (2021 - 2024)</h3>
            <p className="text-gray-700 leading-relaxed">
              Awal mula tertarik dengan dunia desain dan teknologi, serta mulai
              berani mencoba hal-hal baru.
            </p>
          </div>
        </div>

        {/* SMK */}
        <div className="card bg-gradient-to-r from-pink-100 via-purple-100 to-indigo-100 shadow-md hover:shadow-xl transition-all duration-300">
          <div className="card-body">
            <h3 className="card-title text-xl">💻 SMK Negeri 1 Purwosari (2024 - Sekarang)</h3>
            <p className="text-gray-700 leading-relaxed">
              Mendalami pemrograman, desain website, dan membangun portofolio
              digital untuk mengasah keterampilan.
            </p>
          </div>
        </div>

      </div>
    </section>

      <div className="max-w-6xl mx-auto mt-8 text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Kegiatan & Organisasi</h2>
          <p className="text-gray-600">
            Berbagai kegiatan dan organisasi yang pernah kuikuti memberikan banyak
            pengalaman berharga, baik dalam pengembangan diri maupun keterampilan.
          </p>
      </div>

      <div id="features" className="m-auto mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <div className=" card bg-base-100">
          <figure>
            <img src="/latgab.jpeg" alt="" className="rounded-t-xl"/>
          </figure>
          <div tabIndex={0} className="collapse bg-base-100 border-base-300 border">
            <div className="collapse-title font-semibold">Latihan Gabungan Antar Ekstrakurikuler</div>
            <div className="collapse-content text-sm">
              Mengikuti latihan gabungan antar ekstrakurikuler menjadi pengalaman yang bermanfaat. Kegiatan ini memberikan kesempatan untuk berlatih bersama, saling bertukar pengalaman, serta membangun kerja sama dengan anggota dari ekstrakurikuler lain.
            </div>
          </div>
        </div>
        <div className="card bg-base-100">
          <figure>
            <img src="/mcc.JPG" alt="" className="rounded-t-xl"/>
          </figure>
          <div tabIndex={0} className="collapse bg-base-100 border-base-300 border">
            <div className="collapse-title font-semibold">Ekstrakurikuler MCC (Jurnalistik)</div>
            <div className="collapse-content text-sm">
              Di Ekstrakurikuler MCC, aku belajar menulis, membaca, dan mengelola konten jurnalistik. Selain itu, aku juga bergabung di Divisi Desain.
            </div>
          </div>
        </div>
        <div className="card bg-base-100">
          <figure>
            <img src="/pks.jpeg" alt="" className="rounded-t-xl"/>
          </figure>
          <div tabIndex={0} className="collapse bg-base-100 border-base-300 border">
            <div className="collapse-title font-semibold">Ekstrakurikuler PKS</div>
            <div className="collapse-content text-sm">
              Di Ekstrakurikuler PKS (Patroli Keamanan Sekolah), aku belajar menjaga keamanan dan ketertiban di lingkungan sekolah. Selain itu, aku bergabung di Divisi HuMas
            </div>
          </div>
        </div>
      </div>
      
      <section id="skills" className="mt-17 max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-bold mb-6">Soft Skills</h2>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">💬 Komunikasi</h3>
            <p className="text-gray-600">
              Terbiasa menyampaikan ide dengan jelas, baik secara lisan maupun tulisan.
            </p>
          </div>
          <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">🤝 Kerja Sama Tim</h3>
            <p className="text-gray-600">
              Nyaman berkolaborasi dalam proyek dan menghargai kontribusi tiap anggota.
            </p>
          </div>
          <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">⏳ Manajemen Waktu</h3>
            <p className="text-gray-600">
              Mampu mengatur prioritas antara sekolah, ekstrakurikuler, dan hobi.
            </p>
          </div>
          <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">✨ Kreativitas</h3>
            <p className="text-gray-600">
              Selalu menghadirkan ide segar dalam desain maupun pemecahan masalah.
            </p>
          </div>
          <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">⚡ Adaptif</h3>
            <p className="text-gray-600">
              Cepat belajar tools baru dan sigap menghadapi perubahan.
            </p>
          </div>
          <div className="p-6 bg-base-200 rounded-2xl shadow-md hover:shadow-xl transition">
            <h3 className="text-xl font-semibold mb-2">🧩 Problem Solving</h3>
            <p className="text-gray-600">
              Terlatih mencari solusi kreatif saat menghadapi kendala.
            </p>
          </div>
        </div>
      </section>

    </>
  );
}