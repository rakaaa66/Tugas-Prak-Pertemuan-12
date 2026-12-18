import { useEffect } from 'react'
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom'
import recipes from '../data/recipes.js'
import NotFound from './NotFound.jsx'

export default function RecipeDetail() {
  const { id } = useParams() 
  const navigate = useNavigate()
  const location = useLocation()

  const index = recipes.findIndex((r) => r.id === Number(id))
  const recipe = recipes[index]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!recipe) return <NotFound />

  const sebelumnya = recipes[index - 1]
  const berikutnya = recipes[index + 1]

  const kembali = () => {
    if (location.key === 'default') navigate('/resep')
    else navigate(-1)
  }

  return (
    <article className="mx-auto max-w-3xl">
      <button
        onClick={kembali}
        className="mb-5 rounded-md border border-daun/30 px-3 py-1.5 text-sm font-semibold text-daun hover:bg-daun-muda"
      >
        &larr; Kembali
      </button>

      <div className={`flex h-40 items-center justify-center rounded-xl text-8xl ${recipe.warna}`} aria-hidden="true">
        {recipe.emoji}
      </div>

      <h1 className="mt-6 text-4xl font-bold text-daun">{recipe.nama}</h1>
      <p className="mt-1 text-arang/70">
        {recipe.daerah} &middot; {recipe.kategori}
      </p>
      <p className="mt-4 text-lg">{recipe.deskripsi}</p>

      <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-lg border border-daun/15 bg-white p-3">
          <dt className="text-xs text-arang/70">Waktu</dt>
          <dd className="font-semibold">{recipe.waktu}</dd>
        </div>
        <div className="rounded-lg border border-daun/15 bg-white p-3">
          <dt className="text-xs text-arang/70">Porsi</dt>
          <dd className="font-semibold">{recipe.porsi} orang</dd>
        </div>
        <div className="rounded-lg border border-daun/15 bg-white p-3">
          <dt className="text-xs text-arang/70">Tingkat</dt>
          <dd className="font-semibold">{recipe.tingkat}</dd>
        </div>
      </dl>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-daun">Bahan</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          {recipe.bahan.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-bold text-daun">Langkah memasak</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          {recipe.langkah.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ol>
      </section>

      <nav className="mt-10 flex justify-between gap-3 border-t border-daun/15 pt-5 text-sm font-semibold">
        {sebelumnya ? (
          <Link to={`/resep/${sebelumnya.id}`} className="text-sambal hover:underline">
            &larr; {sebelumnya.nama}
          </Link>
        ) : (
          <span />
        )}
        {berikutnya && (
          <Link to={`/resep/${berikutnya.id}`} className="text-sambal hover:underline">
            {berikutnya.nama} &rarr;
          </Link>
        )}
      </nav>
    </article>
  )
}
