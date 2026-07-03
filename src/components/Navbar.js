'use client'

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Car } from "lucide-react"

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
            <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">

                {/* Logo */}
                <Link href='/' className="flex items-center gap-2 font-bold text-xl text-blue-600" >
                    <Car size={28} />
                    <span>Rental Mobil</span>
                </Link>

                {/* Menu Desktop */}
                <div className="hidden md:flex items-cetner gap-8">
                    <Link href='/' className="text-gray-600 hover:text-blue-600 transition" >Beranda</Link>
                    <Link href='/#armada' className="text-gray-600 hover:text-blue-600 transition" >Armada</Link>
                    <Link href='/#tentang' className="text-gray-600 hover:text-blue-600 transition" >Tentang Kami</Link>
                    <Link href='/#testimoni' className="text-gray-600 hover:text-blue-600 transition" >Testimoni</Link>
                    <Link href='/blog' className="text-gray-600 hover:text-blue-600 transition" >Blog</Link>
                </div>

                {/* Wa Desktop */}
                <a href="https://wa.me/6285736564547"
                    target="_blank"
                    className="hidden md:block bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium transition"
                >
                    Hubungi Kami
                </a>

                {/* Hamburger Mobile */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-gray-600"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} /> }
                </button>
            </div>

            {/* Menu Mobile */}
            {isOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-4">
          <Link href="/" className="text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Beranda</Link>
          <Link href="/#armada" className="text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Armada</Link>
          <Link href="/#tentang" className="text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Tentang Kami</Link>
          <Link href="/#testimoni" className="text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Testimoni</Link>
          <Link href="/blog" className="text-gray-600 hover:text-blue-600" onClick={() => setIsOpen(false)}>Blog</Link>
          
            <a href="https://wa.me/6285736564547"
            target="_blank"
            className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-medium text-center"
          >
            Hubungi Kami
          </a>
        </div>
      )}

        </nav>

    );


}