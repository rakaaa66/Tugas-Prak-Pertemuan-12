import { Link } from 'react-router-dom'
import recipes from '../data/recipes.js'
import RecipeCard from '../components/RecipeCard.jsx'

export default function Home() {
  const unggulan = recipes.slice(0, 3)
  const jumlahDaerah = new Set(recipes.map((r) => r.daerah)).size

  return (
    <div className="space-y-12">
      <section className="rounded-xl bg-daun px-6 py-10 text-white sm:px-10">
        <h1 className="max-w-xl text-4xl font-bold leading-tight sm:text-5xl">
          Masak masakan Nusantara dari dapur sendiri
        </h1>
        <p className="mt-4 max-w-xl text-lg text-white/85">
          Kumpulan resep dari Yogyakarta sampai Sumatera Barat, lengkap dengan
          daftar bahan dan langkah yang bisa diikuti pemula.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/resep"
            className="rounded-md bg-kunyit px-5 py-2.5 font-semibold text-arang hover:brightness-95"
          >
            Lihat semua resep
          </Link>
          <Link
            to="/tentang"
            className="rounded-md border border-white/40 px-5 py-2.5 font-semibold hover:bg-white/10"
          >
            Tentang situs ini
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-daun/15 bg-white p-5">
          <p className="font-display text-3xl font-bold text-daun">
            {recipes.length}
          </p>
          <p className="text-sm">resep siap dimasak</p>
        </div>
        <div className="rounded-lg border border-daun/15 bg-white p-5">
          <p className="font-display text-3xl font-bold text-daun">
            {jumlahDaerah}
          </p>
          <p className="text-sm">daerah asal masakan</p>
        </div>
        <div className="rounded-lg border border-daun/15 bg-white p-5">
          <p className="font-display text-3xl font-bold text-daun">4</p>
          <p className="text-sm">kategori: makanan berat, sayuran, minuman, jajanan</p>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-daun">Resep pilihan</h2>
          <Link to="/resep" className="text-sm font-semibold text-sambal hover:underline">
            Lihat semua
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {unggulan.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      </section>

      <section className="max-w-2xl">
        <h2 className="text-2xl font-bold text-daun">Cara memakai situs ini</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Buka halaman Resep, lalu cari nama masakan atau pilih kategori.</li>
          <li>Klik kartu resep untuk melihat bahan dan langkah memasak.</li>
          <li>Pakai tombol Kembali untuk melanjutkan mencari resep lain.</li>
        </ol>
      </section>
    </div>
  )
}
