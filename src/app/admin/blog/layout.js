import { requireAdmin } from '@/lib/auth'

export default async function BlogLayout({ children }) {
  await requireAdmin()
  return <>{children}</>
}