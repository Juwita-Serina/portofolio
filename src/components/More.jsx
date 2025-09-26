// import Hero from "../components/Hero";

export default function More() {
  return (
    <>
      {/* <Hero /> */}

      <div id="features" className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        <div className="card bg-base-200">
          <div className="card-body">
            <h3 className="card-title">Tanggal / Tahun Lahir</h3>
            <p>Desa Wonorejo, Lawang, Malang, Jawa Timur</p>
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

      <section id="contact" className="mt-10">
        <h2 className="text-2xl font-semibold mb-3">Kontak</h2>
        <form className="flex flex-col sm:flex-row gap-2">
          <input className="input input-bordered w-full" placeholder="Nama" />
          <input className="input input-bordered w-full" placeholder="Email" />
          <button className="btn btn-primary">Kirim</button>
        </form>
      </section>
    </>
  );
}