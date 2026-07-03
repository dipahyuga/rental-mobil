'use client'

import { useState, use, useEffect } from "react"
import { motion } from "framer-motion"
import { Users, Settings, Fuel, Check, MessageCircle } from "lucide-react"
import { notFound } from "next/navigation"

export default function DetailArmada({ params }) {
  const { slug } = use(params)
  const [mobil, setMobil] = useState(null)
  const [loading, setLoading] = useState(true)

  const [form, setForm] = useState({
    nama: '',
    tanggal: '',
    jenisSewa: 'harian',
    supir: 'dengan-supir',
    alamat: '',
    catatan: '',
  })

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch('/api/armada')
      const data = await res.json()
      const found = data.find((m) => m.slug === slug)
      if (found) {
        setMobil(found)
      }
      setLoading(false)
    }
    fetchData()
  }, [slug])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

      const pesan = `Halo, saya ingin booking mobil:%0A%0A` +
      `*Mobil:* ${mobil.nama}%0A` +
      `*Nama:* ${form.nama}%0A` +
      `*Tanggal:* ${form.tanggal}%0A` +
      `*Jenis Sewa:* ${form.jenisSewa}%0A` +
      `*Pilihan:* ${form.supir}%0A` +
      `*Alamat:* ${form.alamat}%0A` +
      `*Catatan:* ${form.catatan || '-'}`

    window.open(`https://wa.me/6281234567890?text=${pesan}`, '_blank')
  }

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center text-gray-400">
        Memuat data...
      </div>
    )
  }

  if (!mobil) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12 text-center text-gray-400">
        Armada tidak ditemukan.
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

        {/* Kolom kiri - info mobil */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={mobil.fotoUrl}
            alt={mobil.nama}
            className="w-full rounded-2xl shadow-md mb-6"
          />

          <h1 className="text-3xl font-bold text-gray-800 mb-2">{mobil.nama}</h1>
          <p className="text-gray-400 mb-6">{mobil.merk} • {mobil.tahun}</p>

        {/* Spesifikasi */}
          <div className="flex items-center gap-6 mb-6 text-gray-600">
            <span className="flex items-center gap-2">
              <Users size={18} /> {mobil.kapasitas} Kursi
            </span>
            <span className="flex items-center gap-2">
              <Settings size={18} /> {mobil.transmisi}
            </span>
            <span className="flex items-center gap-2">
              <Fuel size={18} /> BBM
            </span>
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">{mobil.deskripsi}</p>

        {/* Keunggulan */}
          <h3 className="font-semibold text-gray-800 mb-3">Keunggulan</h3>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {mobil.keunggulan.map((item, i) => (
              <span key={i} className="flex items-center gap-2 text-sm text-gray-600">
                <Check size={16} className="text-green-500" />
                {item}
              </span>
            ))}
          </div>

          <p className="text-3xl font-bold text-blue-600">
            Rp {mobil.hargaMulai.toLocaleString('id-ID')}
            <span className="text-base font-normal text-gray-400">/hari</span>
          </p>
        </motion.div>
        
        {/* Kolom Kanan - Form Booking */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-gray-50 rounded-2xl p-8 h-fit"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-6">Form Pemesanan</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                required
                value={form.nama}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Masukkan nama lengkap"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Tanggal Sewa</label>
              <input
                type="date"
                name="tanggal"
                required
                value={form.tanggal}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Jenis Sewa</label>
              <select
                name="jenisSewa"
                value={form.jenisSewa}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="harian">Harian</option>
                <option value="mingguan">Mingguan</option>
                <option value="bulanan">Bulanan</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Pilihan Supir</label>
              <select
                name="supir"
                value={form.supir}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="dengan-supir">Dengan Supir</option>
                <option value="lepas-kunci">Lepas Kunci</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Alamat Penjemputan</label>
              <input
                type="text"
                name="alamat"
                required
                value={form.alamat}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Masukkan alamat"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Catatan (opsional)</label>
              <textarea
                name="catatan"
                value={form.catatan}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Permintaan khusus..."
              />
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 rounded-lg font-semibold transition"
            >
              <MessageCircle size={20} />
              Pesan via WhatsApp
            </button>

          </form>
        </motion.div>




      </div>
    </div>
  );


}


