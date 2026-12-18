import { useEffect, useState } from 'react'
import allRecipes from '../data/recipes.js'
import RecipeCard from '../components/RecipeCard.jsx'
import Loading from '../components/Loading.jsx'

const kategoriList = ['Semua', ...new Set(allRecipes.map((r) => r.kategori))]

export default function Recipes() {
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [keyword, setKeyword] = useState('')
  const [kategori, setKategori] = useState('Semua')

  useEffect(() => {
    const timer = setTimeout(() => {
      setRecipes(allRecipes)
      setLoading(false)
    }, 700)

    return () => clearTimeout(timer) 
  }, [])

  const hasil = recipes.filter((r) => {
    const cocokNama = r.nama.toLowerCase().includes(keyword.toLowerCase())
    const cocokKategori = kategori === 'Semua' || r.kategori === kategori
    return cocokNama && cocokKategori
  })

  return (
    <div>
      <h1 className="text-3xl font-bold text-daun">Daftar Resep</h1>
      <p className="mt-1 text-arang/80">Cari resep berdasarkan nama atau kategori.</p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Cari resep, misalnya soto"
          aria-label="Cari resep"
          className="w-full rounded-md border border-daun/30 bg-white px-3 py-2 focus:outline-2 focus:outline-daun sm:max-w-sm"
        />
        <select
          value={kategori}
          onChange={(e) => setKategori(e.target.value)}
          aria-label="Filter kategori"
          className="rounded-md border border-daun/30 bg-white px-3 py-2 focus:outline-2 focus:outline-daun"
        >
          {kategoriList.map((k) => (
            <option key={k} value={k}>
              {k}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <Loading text="Memuat resep..." />
      ) : hasil.length === 0 ? (
        <p className="py-12 text-center text-arang/70">
          Tidak ada resep yang cocok. Coba kata kunci atau kategori lain.
        </p>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hasil.map((r) => (
            <RecipeCard key={r.id} recipe={r} />
          ))}
        </div>
      )}
    </div>
  )
}
