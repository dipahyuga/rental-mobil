'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"


export default function TambahTestimoni() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        namaCustomer: '',
        tipeMobil: '',
        isi: '',
    })

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        const res = await fetch('/api/testimoni', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        })

        if (res.ok) {
            router.push('/admin/testimoni')
            router.refresh()
        } else {
            alert('Gagal menambah testimoni')
            setLoading(false)
        }
    }


    return (
        <div className="max-w-2xl mx-auto px-4 py-12">

            <div className="flex items-center gap-4 mb-8">
                <Link href='/admin/testimoni' className="text-gray-400 hover:text-gray-600" >
                    <ArrowLeft size={20} />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Tambah Testimoni</h1>
                    <p className="text-gray-500 text-sm">Tambah testimoni pelanggan baru</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Nama Customer</label>
                    <input
                        type="text"
                        name="namaCustomer"
                        required
                        value={form.namaCustomer}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Budi Santoso"
                    />
                    </div>

                    <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Tipe Mobil</label>
                    <input
                        type="text"
                        name="tipeMobil"
                        required
                        value={form.tipeMobil}
                        onChange={handleChange}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Toyota Innova Zenix"
                    />
                    </div>

                    <div>
                    <label className="block text-sm font-medium text-gray-600 mb-1">Isi Testimoni</label>
                    <textarea
                        name="isi"
                        required
                        value={form.isi}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Pelayanan sangat memuaskan..."
                    />
                    </div>

                    <div className="flex gap-3 pt-2">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-2.5 rounded-lg font-medium transition"
                    >
                        {loading ? 'Menyimpan...' : 'Simpan Testimoni'}
                    </button>
                    <Link
                        href="/admin/testimoni"
                        className="flex-1 text-center border border-gray-300 hover:bg-gray-50 text-gray-600 py-2.5 rounded-lg font-medium transition"
                    >
                        Batal
                    </Link>
                </div>
            </form>
        </div>
    );
}






