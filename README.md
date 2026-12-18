# Resep Nusantara

Website multi-halaman dengan React Router (tugas praktikum Teknologi Web).

## Menjalankan
```bash
npm install
npm run dev
```

## Halaman
| URL | Halaman |
|---|---|
| `/` | Home |
| `/resep` | Daftar resep (8 item, card grid, search + filter) |
| `/resep/:id` | Detail resep (URL params) |
| `/tentang` | About |
| `*` | 404 |

## Struktur
```
src/
  components/  Layout, Navbar, Footer, RecipeCard, Loading
  pages/       Home, Recipes, RecipeDetail, About, NotFound
  data/        recipes.js
```
