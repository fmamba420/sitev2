
import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
export const metadata: Metadata = { title: 'MindGlobe', description: 'Find trusted mental health care. Anywhere.' }
export default function Root({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body><Header />{children}<Footer /></body></html>)
}
function Header(){return(<header style={{backdropFilter:'blur(8px)'}} className="sticky top-0 z-30 bg-white/80 border-b border-slate-200"><div className="container py-3 flex items-center justify-between"><div className="flex items-center gap-3"><img src="/logo.png" alt="MindGlobe" className="h-8 w-8"/><span className="font-extrabold text-[#1E3E70]">MINDGLOBE</span></div><nav className="hidden md:flex items-center gap-6 text-sm"><Link href="/search">Search</Link><Link href="/cares">Cares</Link><Link href="/trust">Trust</Link></nav><Link href="/search" className="btn btn-primary">FIND A THERAPIST</Link></div></header>)}
function Footer(){return(<footer className="bg-[#0f203f] text-slate-200 mt-16"><div className="container py-10 flex items-center justify-between"><div className="flex items-center gap-3"><img src="/logo.png" className="h-7 w-7 invert" alt=""/><span className="font-extrabold">MINDGLOBE</span></div><div className="text-sm opacity-80">© 2025 MindGlobe Oy — Built in Finland for the world.</div></div></footer>)}
