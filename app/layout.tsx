import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DersAktif - Okul Yönetim Sistemi',
  description: 'Okulunuzdaki her şeyi verilerle takip edin. Devamsızlık, not takibi, sınav yönetimi ve daha fazlası.',
  keywords: 'okul yönetim sistemi, devamsızlık takibi, not takibi, eğitim yazılımı',
  authors: [{ name: 'DersAktif' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr">
      <body className={inter.className}>
        <Navigation />
        {children}
      </body>
    </html>
  )
}
