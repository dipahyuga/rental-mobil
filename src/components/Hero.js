'use client'

import { motion } from "framer-motion"
import { PhoneCall, ChevronDown } from "lucide-react"

export default function Hero() {
    return (
        <section className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-600 flex items-center justify-center relative">
            
            {/* Konten Utama */}
            <div className="text-center text-white px-4 max-w-4xl mx-auto">

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-blue-200 text-sm font-medium uppercase tracking-widest mb-4"
                >
                    Layanan Sewa Mobil Terpercaya
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className='text-4xl md:text-6xl font-bold mb-6 leading-tight'
                >
                    Perjalanan Nyaman <br />
                    <span className="text-yellow-400">Dimulai Dari Sini</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
                >
                    Armada lengkap, harga terjangkau, dan sopir berpengalaman.
                    Siap antar jemput ke seluruh wilayah.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center"
                    
                >
                <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition"
                >
                    <PhoneCall size={20} />
                    Pesan Sekarang
                </a>

                <a
                    href="#armada"
                    className="flex items-center justify-center gap-2 border-2 border-white text-white hover:bg-white hover:text-blue-800 px-8 py-4 rounded-full font-semibold text-lg transition"
                >
                    Lihat Armada
                </a>

                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white opacity-70"
            >
                <ChevronDown size={32} />
            </motion.div>

        </section>

    );
}