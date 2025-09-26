import Hero from "../components/Hero";
import TrueFocus from '../components/TrueFocus';

export default function Home() {
  return (
    <>
      <Hero />


    
      <section id="portfolio" className="mt-16 text-center">
        <h1 className="text-4xl font-bold mb-2">
          <TrueFocus 
          sentence="Portofolio Milikku"
          manualMode={false}
          blurAmount={8}
          borderColor="purple"
          animationDuration={2}
          pauseBetweenAnimations={1}
          />
        </h1>
        <h2 className="text-2xl font-bold mb-2 mt-7 text-purple-500">Desain</h2>
        <p className="text-gray-500 max-w-xl mx-auto">
          Berikut adalah beberapa karya desain yang aku buat menggunakan Canva ✨.
          Semoga bisa menginspirasi dan memberikan gambaran tentang kreasiku.
        </p>
        <div className="divider">✨</div>
      </section>
      <div id="features" className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <div className="card bg-base-200">
          <figure>
            <img src="/poster_mcc.png" alt="" className="rounded-t-xl"/>
          </figure>
          <div className="card-body">
            <h3 className="card-title">Desain Poster Promosi Ekstrakurikuler</h3>
            <p>Tools: Canva</p>
          </div>
        </div>
        <div className="card bg-base-200">
          <figure>
            <img src="/meta.png" alt="" className="rounded-t-xl"/>
          </figure>
          <div className="card-body">
            <h3 className="card-title">Desain Poster Maulid Nabi</h3>
            <p>Tools: Canva</p>
          </div>
        </div>
        <div className="card bg-base-200">
          <figure>
            <img src="/poster_pks.png" alt="" className="rounded-t-xl"/>
          </figure>
          <div className="card-body">
            <h3 className="card-title">Desain Poster Promosi Ekstrakurikuler</h3>
            <p>Tools: Canva</p>
          </div>
        </div>
      </div>

      <section id="portfolio" className="mt-16 text-center">
        <h2 className="text-2xl font-bold mb-2 mt-2.5 text-purple-500">Pemrograman</h2>
        <p className="text-gray-500 max-w-xl mx-auto">
          “Ini dia beberapa website yang pernah aku kerjakan. Semoga bisa kasih gambaran tentang gaya coding dan kreasiku di dunia web ✨.”
        </p>
        <div className="divider">✨</div>
      </section>
      <div id="features" className="mt-10 flex flex-wrap justify-center gap-6">
  <div className="card bg-base-200 w-full max-w-md mx-aut">
    <figure>
      <img src="/web_pks.png" alt="" className="rounded-t-xl"/>
    </figure>
    <div className="card-body">
      <h3 className="card-title">Website Ekstrakurikuler</h3>
      <p>Tools: Visual Studio Code</p>
    </div>
  </div>
  <div className="card bg-base-200 w-full max-w-md mx-aut">
    <figure>
      <img src="/web_candi.png" alt="" className="rounded-t-xl"/>
    </figure>
    <div className="card-body">
      <h3 className="card-title">Website Sejarah Petirtaan Belahan</h3>
      <p>Tools: Visual Studio Code, XAMPP (MySQL)</p>
    </div>
  </div>
</div>

      <section id="closing" className="mt-20 text-center">
        <h2 className="text-2xl font-bold mb-4">Terima Kasih Sudah Berkunjung ✨</h2>
        <p className="text-gray-500 max-w-xl mx-auto mb-6">
          Aku percaya setiap karya kecil bisa memberi dampak besar.  
          Yuk, kenal lebih lanjut dan lihat karya-karya lainnya!
        </p>
        <a href="/about" className="btn btn-primary">
          Kenal Lebih Lanjut
        </a>
      </section>

    </>
  );
}