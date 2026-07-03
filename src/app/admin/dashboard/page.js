import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import jwt from 'jsonwebtoken'
import LogoutButton from '@/components/LogoutButton'
import prisma from '@/lib/prisma'

export default async function Dashboard() {
  const cookieStore = await cookies()
  const token = cookieStore.get('admin_token')

  if (!token) {
    redirect('/admin')
  }

  try {
    jwt.verify(token.value, process.env.JWT_SECRET)
  } catch (error) {
    redirect('/admin')
  }

  // ambil total data dari database
  const [totalArmada, totalBlog, totalTestimoni] = await Promise.all([
    prisma.armada.count(),
    prisma.blog.count(),
    prisma.testimonial.count(),
  ])


  return (
    <div className="px-4 py-12 max-w-6xl mx-auto">
      <div className='flex items-center justify-between mb-8'>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Dashboard Admin</h1>
          <p className="text-gray-500 mt-2">Selamat datang di panel admin!</p>
        </div>
        <LogoutButton />
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-3 gap-6'>
        <Link href="/admin/armada" className="bg-blue-50 rounded-2xl p-6 hover:bg-blue-100 transition">
          <p className="text-sm text-gray-500 mb-1">Total Armada</p>
          <p className="text-3xl font-bold text-blue-600">{totalArmada}</p>
        </Link>
         <Link href="/admin/blog" className="bg-green-50 rounded-2xl p-6 hover:bg-green-100 transition">
          <p className="text-sm text-gray-500 mb-1">Total Blog</p>
          <p className="text-3xl font-bold text-green-600">{totalBlog}</p>
        </Link>
        <Link href="/admin/testimoni" className="bg-yellow-50 rounded-2xl p-6 hover:bg-yellow-100 transition">
          <p className="text-sm text-gray-500 mb-1">Total Testimoni</p>
          <p className="text-3xl font-bold text-yellow-600">{totalTestimoni}</p>
        </Link>
      </div>
    </div>
  )
}