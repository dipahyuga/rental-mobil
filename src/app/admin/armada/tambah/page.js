'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"


export default function TambahArmada() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
    nama: '',
    slug: '',
    merk: '',
    tahun: '',
    kapasitas: '',
    transmisi: 'AT',
    hargaMulai: '',
    fotoUrl: '',
    deskripsi: '',
    keunggulan: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    // Auto-generate slug dari nama
    if (name === 'name') {
        const slug = value    
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '')
            setForm({ ...form, nama: value, slug })
    } else {
        setForm({ ...form, [name]: value })
    }
  } 

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    // Konversi keunggulan dari string ke array
    const keunggulanArray = form.keunggulan
        .split(',')
        .map((k) => k.trim())
        .filter((k) => k !== '')

    const res = await fetch('/api/armada', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, keunggulan: keunggulanArray }),
    })

    if (res.ok) {
        router.push('/admin/armada')
        router.refresh()
    } else {
        alert('Gagal menambah data')
        setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">

        <div className="flex items-center gap-4 mb-8">
            <Link href='/admin/armada' className="text-gray-400 hover:text-gray-600" > 
                <ArrowLeft size={20} />
            </Link>
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Tambah Armada</h1>
                <p className="text-gray-500 text-sm">Isi data kendataan baru</p>
            </div>
        </div>

         <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border p-6 space-y-4">

            <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Nama Kendaraan</label>
            <input
                type="text"
                name="nama"
                required
                value={form.nama}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Toyota Innova Zenix"
            />
            </div>

            <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
                Slug <span className="text-gray-400 font-normal">(auto-generate)</span>
            </label>
            <input
                type="text"
                name="slug"
                required
                value={form.slug}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                placeholder="toyota-innova-zenix"
            />
            </div>

            <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Merk</label>
                <input
                type="text"
                name="merk"
                required
                value={form.merk}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Toyota"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Tahun</label>
                <input
                type="number"
                name="tahun"
                required
                value={form.tahun}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="2024"
                />
            </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Kapasitas (kursi)</label>
                <input
                type="number"
                name="kapasitas"
                required
                value={form.kapasitas}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="7"
                />
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Transmisi</label>
                <select
                name="transmisi"
                value={form.transmisi}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                <option value="AT">AT (Otomatis)</option>
                <option value="MT">MT (Manual)</option>
                </select>
            </div>
            </div>

            <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Harga per Hari (Rp)</label>
            <input
                type="number"
                name="hargaMulai"
                required
                value={form.hargaMulai}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="500000"
            />
            </div>

            <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">URL Foto</label>
            <input
                type="text"
                name="fotoUrl"
                required
                value={form.fotoUrl}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://..."
            />
            </div>

            <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Deskripsi</label>
            <textarea
                name="deskripsi"
                required
                value={form.deskripsi}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Deskripsi kendaraan..."
            />
            </div>

            <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
                Keunggulan <span className="text-gray-400 font-normal">(pisahkan dengan koma)</span>
            </label>
            <input
                type="text"
                name="keunggulan"
                value={form.keunggulan}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="AC Dingin, Bagasi Luas, Audio System"
            />
            </div>

            <div className="flex gap-3 pt-2">
            <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-2.5 rounded-lg font-medium transition"
            >
                {loading ? 'Menyimpan...' : 'Simpan Armada'}
            </button>
            <Link
                href="/admin/armada"
                className="flex-1 text-center border border-gray-300 hover:bg-gray-50 text-gray-600 py-2.5 rounded-lg font-medium transition"
            >
                Batal
            </Link>
            </div>

        </form>
    </div>
  );
}




