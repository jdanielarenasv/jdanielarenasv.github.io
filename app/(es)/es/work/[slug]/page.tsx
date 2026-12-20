import type { Metadata } from 'next'
import { CasePage } from '@/components/site'
import { projects } from '@/lib/content'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = projects.find((x) => x.slug === slug)!
  return { title: `${p.name}: ${p.tagline.es} | Daniel Arenas`, description: p.problem.es, openGraph: { images: [p.cover] } }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  return <CasePage slug={slug} locale="es" />
}
