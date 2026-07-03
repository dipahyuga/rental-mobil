export const revalidate = 0

import Link from "next/link";
import { Calendar, ArrowRight, ArrowLeft } from "lucide-react";
import prisma from "@/lib/prisma";


export default async function BlogPage() {

  const blogs = await prisma.blog.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="max-w-6xl mx-auto px-4 py-16">

      <div className="text-center mb-14">
        <p className="text-blue-600 font-medium uppercase traacking-widest text-sm mb-2">
          Artikel & Tips
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Blog Kami
        </h1>
      </div>

      {blogs.length === 0 ? (
        <p className="text-center text-gray-400">Belum ada partikel</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((artikel) => (
            <Link
              key={artikel.id}
              href={`/blogs/${artikel.slug}`}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:Shadow-xl transition group"
            >
              <img 
                src={artikel.fotoCover}
                alt={artikel.judul}
                className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <Calendar size={14} />
                  <span>
                    {new Date(artikel.createdAt).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <h2 className="font-bold text-gray-800 text-lg mb-2 group-hover:text-blue-600 transition">
                  {artikel.judul}
                </h2>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2"> 
                  {artikel.konten}
                </p>
                <span className="flex items-center gap-1 text-blue-600 text-sm font-medium">
                  Baca Selengkapnya <ArrowLeft size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
