export const revalidate = 0

import Hero from '@/components/Hero'
import SectionArmada from '@/components/SectionArmada'
import SectionTentang from '@/components/SectionTentang'
import SectionTestimoni from '@/components/SectionTestimoni'
import prisma from '@/lib/prisma'

export default async function Home() {
  const armada = await prisma.armada.findMany({
    orderBy: { createdAt: 'desc' }
  })

  const testimoni = await prisma.testimonial.findMany({
    orderBy: { createdAt: 'desc' }
  })

  return (
    <>
      <Hero />
      <SectionArmada armada={armada} />
      <SectionTentang />
      <SectionTestimoni testimoni={testimoni} />
    </>
  )
}