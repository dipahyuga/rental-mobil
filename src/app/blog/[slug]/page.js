import { use } from "react";
import Link from "next/link";
import { Calendar, ArrowLeft } from "lucide-react";

const dummyBlog = [
    {
        slug: 'tips-memilih-rental-mobil',
        judul: 'Tips Memilih Rental Mobil yang Terpercaya',
        fotoCover: 'https://placehold.co/800x400?text=Tips+Rental',
        publishedAt: '2026-06-15',
        konten: `Memilih jasa rental mobil yang terpercaya sangat penting untuk kenyamanan perjalanan Anda. Berikut beberapa tips yang bisa Anda terapkan.

    Pertama, pastikan rental memiliki legalitas yang jelas seperti SIUP dan dokumen kendaraan yang lengkap. Kedua, cek kondisi fisik mobil sebelum melakukan pembayaran, termasuk kondisi ban, AC, dan kelengkapan surat-surat kendaraan.

    Ketiga, baca ulasan dari pelanggan sebelumnya untuk mengetahui kualitas pelayanan. Terakhir, pastikan ada kontrak sewa yang jelas mengenai biaya, durasi, dan tanggung jawab kerusakan.`,
    },
    {
        slug: 'persiapan-mudik-lebaran',
        judul: 'Persiapan Mudik Lebaran dengan Mobil Sewaan',
        fotoCover: 'https://placehold.co/800x400?text=Mudik+Lebaran',
        publishedAt: '2026-06-10',
        konten: `Mudik lebaran menggunakan mobil sewaan bisa menjadi pilihan tepat untuk kenyamanan keluarga. Berikut persiapan yang perlu dilakukan.

    Booking jauh-jauh hari sebelum lebaran karena permintaan rental mobil meningkat drastis menjelang hari raya. Pastikan juga untuk memilih jenis mobil yang sesuai dengan jumlah penumpang dan barang bawaan.

    Jangan lupa untuk mengecek rute perjalanan dan estimasi waktu tempuh, terutama jika melewati jalur yang rawan macet saat arus mudik.`,
    },
    {
        slug: 'perbedaan-sewa-lepas-kunci-dengan-supir',
        judul: 'Perbedaan Sewa Lepas Kunci dan Dengan Supir',
        fotoCover: 'https://placehold.co/800x400?text=Lepas+Kunci',
        publishedAt: '2026-06-05',
        konten: `Saat menyewa mobil, Anda akan dihadapkan pada dua pilihan: lepas kunci atau dengan supir. Masing-masing punya kelebihan tersendiri.

    Sewa lepas kunci cocok untuk Anda yang ingin kebebasan penuh mengatur perjalanan tanpa terikat jadwal supir. Namun Anda harus memiliki SIM yang valid dan siap bertanggung jawab penuh atas kendaraan.

    Sewa dengan supir lebih cocok untuk perjalanan jauh atau ke daerah yang belum familiar, karena supir biasanya sudah berpengalaman dengan rute dan kondisi jalan setempat.`,
    },
]

export default function DetailBlog({ params }) {
    const { slug } = use(params)
    const artikel = dummyBlog.find((a) => a.slug === slug) || dummyBlog[0]

    return (
        <div className="max-w-3xl mx-auto px-4 py-16">

            <Link
                href='/blog'
                className="flex items-center gap-2 text-blue-600 text-sm font-medium mb-8 hover:gap-3 transition-all"
            >
                <ArrowLeft size={16} />
                Kembali ke Blog
            </Link>

            <img 
                src={artikel.fotoCover}
                alt={artikel.judul}
                className="w-full rounded-2xl shadow-md mb-8"
            />

            <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                <Calendar size={14} />
                <span>
                    {new Date(artikel.publishedAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                    })}
                </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-6">
                {artikel.judul}
            </h1>

            <div className="prose prose-gray max-w-none">
                {artikel.konten.split('\n\n').map((paragraf, i) => (
                    <p key={i} className="text-gray-600 leading-relaxed mb-4">
                        {paragraf}
                    </p>
                    
                ))}
            </div>
        </div>
    );
}



