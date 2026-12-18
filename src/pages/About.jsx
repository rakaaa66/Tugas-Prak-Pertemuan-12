export default function About() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-daun">Tentang Situs</h1>
      <p className="mt-4">
        Resep Nusantara adalah website multi-halaman yang dibuat dengan React
        dan React Router sebagai tugas praktikum mata kuliah Teknologi Web.
        Isinya kumpulan resep masakan Indonesia yang bisa dicari dan dibuka
        satu per satu.
      </p>

      <h2 className="mt-8 text-xl font-bold text-daun">Teknologi yang dipakai</h2>
      <ul className="mt-2 list-disc space-y-1 pl-5">
        <li>React dan Vite</li>
        <li>React Router (NavLink, nested route, useParams, useNavigate)</li>
        <li>Tailwind CSS</li>
      </ul>

      <h2 className="mt-8 text-xl font-bold text-daun">Pembuat</h2>
      <dl className="mt-2 grid max-w-sm grid-cols-[7rem_1fr] gap-y-1">
        <dt className="text-arang/70">Nama</dt>
        <dd>Raka Dwi Susilo</dd>
        <dt className="text-arang/70">Program studi</dt>
        <dd>Sistem Informasi</dd>
        <dt className="text-arang/70">Kampus</dt>
        <dd>Universitas Ahmad Dahlan</dd>
      </dl>
    </div>
  )
}
