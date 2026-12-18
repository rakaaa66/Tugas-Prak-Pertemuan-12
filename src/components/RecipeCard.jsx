import { Link } from 'react-router-dom'

export default function RecipeCard({ recipe }) {
  return (
    <Link
      to={`/resep/${recipe.id}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-daun/15 bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-daun"
    >
      <div
        className={`flex h-32 items-center justify-center text-6xl ${recipe.warna}`}
        aria-hidden="true"
      >
        {recipe.emoji}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <h3 className="text-lg font-bold text-daun group-hover:underline">
          {recipe.nama}
        </h3>
        <p className="text-sm text-arang/70">
          {recipe.daerah} &middot; {recipe.waktu}
        </p>
        <p className="mt-1 line-clamp-2 text-sm">{recipe.deskripsi}</p>
        <span className="mt-auto pt-3 text-xs font-semibold text-sambal">
          {recipe.kategori}
        </span>
      </div>
    </Link>
  )
}
