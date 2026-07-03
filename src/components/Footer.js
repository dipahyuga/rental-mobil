import Link from "next/link";
import { Car, MapPin, Phone, Mail, Tv } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">

                {/* Logo & Deskripsi */}
                <div>
                    <div className="flex items-center gap-2 text-white font-bold text-xl mb-4">
                        <Car size={24} />
                        <span>Rental Mobil</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">
                        Layanan sewa mobil terpercaya dengan armada lengkap dan harga terjangkau di seluruh wilayah.
                    </p>
                </div>

                {/* Navigasi */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Navigasi</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/" className="hover:text-white transition">Beranda</Link></li>
                        <li><Link href="/#armada" className="hover:text-white transition">Armada</Link></li>
                        <li><Link href="/#tentang" className="hover:text-white transition">Tentang Kami</Link></li>
                        <li><Link href="/blog" className="hover:text-white transition">Blog</Link></li>
                    </ul>
                </div>

                {/* Kontak */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Kontak</h3>
                    <ul className="space-y-3 text-sm"> 
                        <li className="flex items-start gap-2">
                            <MapPin size={16} className="mt-0.5 flex-shrink-0" />
                            <span>Jl. xxxxxx</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Phone size={16} />
                            <span>+62xxxxxxxx</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <Mail size={16} />
                            <span>admin@xxxxxx</span>
                        </li>
                    </ul>
                </div>

                {/* Social Media */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Ikuti Kami</h3>
                    <div className="flex gap-3">
                        <a
                            href="#"
                            target="_blank"
                            className="bg-gray-800 hover:bg-blue-600 p-2 rounded-full transition"
                        >
                            <Tv size={18} />
                        </a>
                        <a
                            href="#"
                            target="_blank"
                            className="bg-gray-800 hover:bg-blue-600 p-2 rounded-full transition"
                        >
                            <Tv size={18} />
                        </a>
                    </div>
                </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
                     © {new Date().getFullYear()} RentalMobil. All rights reserved.
                </div>

            </div>
        </footer>

    );
}