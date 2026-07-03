'use client'

import { motion } from "framer-motion"
import { Users, Fuel, Settings, ArrowRight } from "lucide-react"
import Link from "next/link"



export default function SectionArmada( { armada }) {
    return (
        <section id="armada" className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-4">

                {/* Header Section */}
                <div className="text-center mb-14">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-blue-600 font-medium uppercase tracking-widest text-sm mb-2"
                    >
                        Pilihan Kendaraan
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-gray-800"
                    >
                        Armada Kami
                    </motion.h2>
                </div>

                {/* Grid Aramda */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {armada.map((mobil, index) => (
                        <motion.div
                        key={mobil.id}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
                        >
                        {/* Foto */}
                        <img
                            src={mobil.fotoUrl}
                            alt={mobil.nama}
                            className="w-full h-48 object-cover"
                        />

                        {/* Info */}
                        <div className="p-5">
                            <h3 className="text-lg font-bold text-gray-800 mb-1">{mobil.nama}</h3>
                            <p className="text-sm text-gray-400 mb-4">{mobil.merk} • {mobil.tahun}</p>

                            {/* Spesifikasi */}
                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-5">
                            <span className="flex items-center gap-1">
                                <Users size={14} />
                                {mobil.kapasitas} Kursi
                            </span>
                            <span className="flex items-center gap-1">
                                <Settings size={14} />
                                {mobil.transmisi}
                            </span>
                            <span className="flex items-center gap-1">
                                <Fuel size={14} />
                                BBM
                            </span>
                        </div>

                        {/* Harga & Tombol */}
                        <div className="flex items-center justify-between">
                        <div>
                            <p className="text-xs text-gray-400">Mulai dari</p>
                            <p className="text-blue-600 font-bold text-lg">
                            Rp {mobil.hargaMulai.toLocaleString('id-ID')}
                            <span className="text-sm font-normal text-gray-400">/hari</span>
                            </p>
                        </div>
                        <Link
                            href={`/armada/${mobil.slug}`}
                            className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition"
                        >
                            Pesan <ArrowRight size={14} />
                        </Link>
                        </div>
                    </div>
                    </motion.div>
                ))}
                </div>
            </div>
        </section>
    );
}
