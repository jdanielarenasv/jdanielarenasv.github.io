import type { Metadata } from 'next'
import '../../globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://jdanielarenasv.github.io'),
  title: 'Daniel Arenas, ingeniero full stack senior y de IA',
  description:
    'Portafolio de Daniel Arenas: agentes de IA, servidores MCP, asistentes de WhatsApp y productos web y móviles con React, Next.js, Node.js y Supabase.',
  alternates: { canonical: '/es/', languages: { en: '/' } },
  openGraph: { images: ['/work/recompra-1.jpg'] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
