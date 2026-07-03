import { requireAdmin } from '@/lib/auth'

export default async function TestimoniLayout({ children }) {
  await requireAdmin()
  return <>{children}</>
}