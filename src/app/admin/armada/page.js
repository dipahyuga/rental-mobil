'use client'

import { useState, useEffect } from "react"
import Link from "next/link"
import { Plus, Pencil, Trash2, ArrowLeft } from "lucide-react"



export default function AdminArmada() {
    const [armada, setArmada] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchArmada = async () => {
        const res = await fetch('/api/armada')
        const data = await res.json()
        setArmada(Array.isArray(data) ? data : [])
        setLoading(false)
    }

    useEffect(() => {
        fetchArmada()
    }, [])

    const handleDelete = async (id, nama) => {
        if (!confirm(`Hapus ${nama}?`)) return 

        const res = await fetch(`/api/armada/${id}`, { method: 'DELETE' })
        if (res.ok) {
            fetchArmada()
        } else {
            alert ('Gagal menghapus data')
        }
    }


    return (
        <div className="max-w-6xl mx-auto px-4 py-12">

            <div className="flex items-center justify-between mb-8">
                <div className="flex items0center gap-4">
                    <Link href='/admin/dashboard' className="text-gray-400 hover:text-gray-600" >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Kelola Armada </h1>
                        <p className="text-gray-500 texgt-sm">Tambah, edit, atau hapus armada</p>
                    </div>
                </div>
                <Link
                    href='/admin/armada/tambah'
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                    <Plus size={16} />
                    Tambah Armada
                </Link>
            </div>

            {loading ? (
                <p className="text-gray-400 text-center py-12">Memuat data...</p>
            ) : armada.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                    <p className="mb-4">Belum ada data armada</p>
                    <Link href='/admin/armada/tambah' className="text-blue-600 hover:underline" >
                        Tambah armada pertama
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Nama</th>
                            <th className="px-6 py-3 text-left">Merk</th>
                            <th className="px-6 py-3 text-left">Tahun</th>
                            <th className="px-6 py-3 text-left">Harga/hari</th>
                            <th className="px-6 py-3 text-left">Aksi</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                        {armada.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-800">{item.nama}</td>
                            <td className="px-6 py-4 text-gray-500">{item.merk}</td>
                            <td className="px-6 py-4 text-gray-500">{item.tahun}</td>
                            <td className="px-6 py-4 text-gray-500">
                                Rp {item.hargaMulai.toLocaleString('id-ID')}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                <Link
                                    href={`/admin/armada/edit/${item.id}`}
                                    className="text-blue-500 hover:text-blue-700"
                                >
                                    <Pencil size={16} />
                                </Link>
                                <button
                                    onClick={() => handleDelete(item.id, item.nama)}
                                    className="text-red-500 hover:text-red-700"
                                >
                                    <Trash2 size={16} />
                                </button>
                                </div>
                            </td>
                            </tr>
                        ))}
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    )
}


