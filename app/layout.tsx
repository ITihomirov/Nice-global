import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { GlobalStateProvider } from './hooks/location-state'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'NICE Global | Nearshore Outsourcing Excellence for Businesses',
  description: 'NICE Global | Nearshore Outsourcing Excellence for Businesses',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <GlobalStateProvider >
      <html lang="en">
        <body className={inter.className}>{children}</body>
      </html>
    </GlobalStateProvider>
  )
}

