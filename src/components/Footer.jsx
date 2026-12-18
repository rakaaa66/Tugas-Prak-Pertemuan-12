export default function Footer() {
  return (
    <footer className="border-t border-daun/15 bg-daun-muda">
      <div className="mx-auto max-w-5xl px-4 py-5 text-sm text-daun">
        <p>
          &copy; {new Date().getFullYear()} Resep Nusantara.
        </p>
      </div>
    </footer>
  )
}
