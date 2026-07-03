import {Geist} from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const geist = Geist({
  subsets: ['latin'],
})

export const metadata = {
  title: 'Retal Mobil - Sewa Mobil Terpercaya',
  description: 'Layanan sewa mobil terpercaya dengan armada lengkap dan harga terjangkau',
}

export default function RootLayout({ children }) {
  return (

    <html lang="id">
      <body className={geist.className}>
        <Navbar />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>

  )
}