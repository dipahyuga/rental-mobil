'use client'

import { useState, useEffect } from "react"
import Link from "next/link"
import { Plus, Pencil, Trash2, ArrowBigLeft, ArrowLeft } from "lucide-react"

export default function AdminBlog() {
    const [blogs, setBlogs] = useState([])
    const [loading, setLoading] = useState(true)

    const fetchBlogs = async () => {
        const res = await fetch('/api/blog')
        const data = await res.json()
        setBlogs(Array.isArray(data) ? data : [])
        setLoading(false)
    }

    useEffect(() => {
        fetchBlogs()
    }, [])

    const handleDelete = async (id, judul) => {
        if (!confirm(`Hapus artikel "${judul}"?`)) return

        const res = await fetch(`/api/blog/${id}`, { methode: 'DELETE' })
        if (res.ok) {
            fetchBlogs()
        } else {
            alert('Gagal menghapus artikel')
        }
    }

    return (
        <div className="max-w-6xl mx-auto px-4 py-12">

            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-4">
                    <Link href='/admin/dashboard' className="text-gray-400 hover:text-gray-600" >
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">Kelola Blog</h1>
                        <p className="text-gray-500 text-sm">Tambah, edit atau hapus artikel</p>
                    </div>
                </div>
                <Link
                    href='/admin/blog/tambah'
                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                    <Plus size={16} />
                    Tambah Artikel
                </Link>
            </div>

            {loading ? (
                <p className="text-gray-400 text-center py-12">Memuat data... </p>
            ) : blogs.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                    <p className="mb-4">Belum ada artikel</p>
                    <Link href='/admin/blog/tambah' className="text-blue-600 hover:underline" >
                        Tambah artikel pertama
                    </Link>
                </div>
            ) : (
                <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">
                    <table className="w-full text-sm">
                        <thead className="bg-gray-50 text-gray-500 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Judul</th>
                            <th className="px-6 py-3 text-left">Slug</th>
                            <th className="px-6 py-3 text-left">Tanggal</th>
                            <th className="px-6 py-3 text-left">Aksi</th>
                        </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                        {blogs.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 font-medium text-gray-800">{item.judul}</td>
                            <td className="px-6 py-4 text-gray-500">{item.slug}</td>
                            <td className="px-6 py-4 text-gray-500">
                                {new Date(item.createdAt).toLocaleDateString('id-ID')}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                <Link
                                    href={`/admin/blog/edit/${item.id}`}
                                    className="text-blue-500 hover:text-blue-700"
                                >
                                    <Pencil size={16} />
                                </Link>
                                <button
                                    onClick={() => handleDelete(item.id, item.judul)}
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
    );
}




