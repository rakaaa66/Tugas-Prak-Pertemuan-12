import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="font-display text-7xl font-bold text-sambal">404</p>
      <h1 className="mt-2 text-2xl font-bold text-daun">Halaman tidak ditemukan</h1>
      <p className="mt-2 text-arang/80">
        Alamat yang kamu buka tidak ada atau resepnya sudah dihapus.
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-md bg-daun px-5 py-2.5 font-semibold text-white hover:brightness-110"
      >
        Kembali ke beranda
      </Link>
    </div>
  )
}
