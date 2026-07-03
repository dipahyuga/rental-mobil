'use client'

import { useState, useEffect, useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Car, Users, Award, MapPin } from "lucide-react"

const stats = [
    { icon: Car, angka: 20, label: 'Unit Armada', suffix: '+' },
    { icon: Users, angka: 500, label: 'Pelanggan Puas', suffix: '+' },
    { icon: Award, angka: 8, label: 'Tahun Pengalaman', suffix: '+' },
    { icon: MapPin, angka: 15, label: 'Kota Tujuan', suffix: '+' },
]

function Counter({ target }) {
    const [count, setCount] = useState(0)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        if (!isInView) return

        let start = 0
        const duration = 2000
        const increment = target / (duration / 16 )

        const timer = setInterval(() => {
            start += increment
            if (start >= target) {
                setCount(target)
                clearInterval(timer)
            } else {
                setCount(Math.floor(start))
            }
        }, 16)

        return () => clearInterval(timer)
    }, [isInView, target])

    return <span ref={ref}>{count}</span>
}

export default function SectionTentang() {
    return (
        <section id="tentang" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4">

                {/* Header */}
                <div className="text-center mb-14">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="text-blue-600 font-medium uppercase tracking-widest text-sm mb-2"
                    >
                        Siapa Kami
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-4xl font-bold text-gray-800 mb-6"
                    >
                        Tentang Kami
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: true }}
                        className="text-gray-500 max-w-2xl mx-auto text-lg"
                    >
                        Kami adalah penyedia jasa rental mobil terpercaya dengan pengalaman 
                        lebih dari 8 tahun. Kepuasan pelanggan adalah prioritas utama kami.
                    </motion.p>
                </div>

                {/* Stats Counter */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="text-center p-6 rounded-2xl bg-blue-50 hover:bg-blue-100 transition"
                        >
                        <div className="flex justify-center mb-4">
                            <stat.icon size={36} className="text-blue-600" />
                        </div>
                        <p className="text-4xl font-bold text-blue-700 mb-1">
                            <Counter target={stat.angka} />
                            {stat.suffix}
                        </p>
                        <p className="text-gray-500 text-sm">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );

}