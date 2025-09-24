import './globals.css'
import Link from 'next/link'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen font-sans bg-gray-50">
        <header className="bg-gradient-to-r from-green-400 via-lime-300 to-teal-300 shadow-lg sticky top-0 z-50">
          <div className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="text-2xl font-bold text-white">Mubashar Hassan</h1>
            <nav className="space-x-6 font-semibold text-white">
              <Link href="/" className="hover:text-yellow-400 transition">Home</Link>
              <Link href="/about" className="hover:text-yellow-400 transition">About</Link>
              <Link href="/contact" className="hover:text-yellow-400 transition">Contact</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="bg-gradient-to-r from-green-400 via-lime-300 to-teal-300 text-white py-8 text-center shadow-inner">
          © {new Date().getFullYear()} Mubashar Hassan | AI Portfolio
        </footer>
      </body>
    </html>
  )
}
