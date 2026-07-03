import { requireAdmin } from '@/lib/auth'

export default async function ArmadaLayout({ children }) {
  await requireAdmin()
  return <>{children}</>
}