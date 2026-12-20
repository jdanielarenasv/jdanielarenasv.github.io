import type { Metadata } from 'next'
import '../globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://jdanielarenasv.github.io'),
  title: 'Daniel Arenas, Senior Full Stack & AI Engineer',
  description:
    'Portfolio of Daniel Arenas: AI agents, MCP servers, WhatsApp assistants and web and mobile products built with React, Next.js, Node.js and Supabase.',
  alternates: { canonical: '/', languages: { es: '/es/' } },
  openGraph: { images: ['/work/recompra-1.jpg'] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
