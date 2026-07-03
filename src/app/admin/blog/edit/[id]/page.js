'use client'

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

export default function EditBlog({ params }) {
    const { id } = use(params)
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        judul: '',
        slug: '',
        konten: '',
        fotoCover: '',
    })

    useEffect(() => {
        const fetchData = async () => {
            const res = await fetch('/api/blog')
            const data = await res.json()
            const blog = data.find((b) => b.id === parseInt(id))
            if (blog) setForm(blog)
        }
    fetchData()
    }, [id])

    const handleChange = (e) => {
        const { name,value } = e.target
        if (name === 'judul') {
            const slug = value
            .toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^a-z0-9-]/g, '')
        setForm({ ...form, judul: value, slug })
        } else {
            setForm({ ...form, [name]: value })
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)

        const res = await fetch(`/api/blog/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        })


        if (res.ok) {
            router.push('/admin/blog')
            router.refresh()
        } else {
            alert('Gagal Menghapus artikel')
            setLoading(false)
        }
    }

return (

    <div className="max-w-2xl mx-auto px-4 py-12">
        
        <div className="flex otems-center gap-4 mb-8">
            <Link href='/admin/blog' className="text-gray-400 hover:text-gray-600"  >
                <ArrowLeft size={20} />
            </Link>
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Edit Artikel</h1>
                <p className="text-gray-500 text-sm">Ubah isi artikel</p>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm border p-6 space-y-4">

            <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Judul Artikel</label>
                <input
                    type="text"
                    name="judul"
                    required
                    value={form.judul}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

             <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Slug</label>
                <input
                    type="text"
                    name="slug"
                    required
                    value={form.slug}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">URL Foto Cover</label>
                <input
                    type="text"
                    name="fotoCover"
                    required
                    value={form.fotoCover}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Konten Artikel</label>
                    <textarea
                        name="konten"
                        required
                        value={form.konten}
                        onChange={handleChange}
                        rows={12}
                        className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            <div className="flex gap-3 pt-2">
                <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-2.5 rounded-lg font-medium transition"
                >
                    {loading ? 'Menyimpan...' : 'Update Artikel'}
                </button>
                <Link
                    href="/admin/blog"
                    className="flex-1 text-center border border-gray-300 hover:bg-gray-50 text-gray-600 py-2.5 rounded-lg font-medium transition"
                >
                    Batal
                </Link>
            </div>
        </form>
    </div>
);
}


