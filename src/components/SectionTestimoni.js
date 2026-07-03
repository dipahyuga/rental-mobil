'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react'

function getInisial(nama) {
  return nama
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export default function SectionTestimoni({ testimoni }) {
  const [index, setIndex] = useState(0)

  const next = () => {
    setIndex((prev) => (prev + 1) % testimoni.length)
  }

  const prev = () => {
    setIndex((prev) => (prev - 1 + testimoni.length) % testimoni.length)
  }

  if (!testimoni || testimoni.length === 0) {
    return null
  }

  const current = testimoni[index]

  return (
    <section id='testimoni' className='py-20 bg-blue-900 text-white'>
      <div className='max-w-3xl mx-auto px-4'>

        <div className='text-center mb-14'>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-blue-300 font-medium uppercase tracking-widest text-sm mb-2"
          >
            Kata Mereka
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold"
          >
            Testimoni Pelanggan
          </motion.h2>
        </div>

         <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="bg-blue-800 rounded-2xl p-8 md:p-10 text-center"
            >
              <Quote className="mx-auto mb-4 text-blue-400" size={36} />

              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="#facc15" className="text-yellow-400" />
                ))}
              </div>

              <p className="text-blue-100 text-lg mb-6 italic">
                {current.isi}
              </p>

              {/* Avatar Inisial */}
              <div className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                  {getInisial(current.namaCustomer)}
                </div>
                <p className="font-bold text-lg">{current.namaCustomer}</p>
                <p className="text-blue-300 text-sm">{current.tipeMobil}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <button
            onClick={prev}
            className="absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 bg-white text-blue-900 p-2 rounded-full hover:bg-blue-100 transition"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            className="absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 bg-white text-blue-900 p-2 rounded-full hover:bg-blue-100 transition"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimoni.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === index ? 'bg-white w-6' : 'bg-blue-500'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}



