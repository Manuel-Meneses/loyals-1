import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "LexNova Abogados — Estrategia Legal Corporativa y Humanizada",
  description:
    "Un enfoque legal riguroso y humano para disputas corporativas y privadas complejas.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // Agregamos scroll-smooth aquí para la navegación funcional
    <html lang="es" className="scroll-smooth">
      <body className={`font-sans ${inter.variable} ${jetbrainsMono.variable} bg-[#0D1117]`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}