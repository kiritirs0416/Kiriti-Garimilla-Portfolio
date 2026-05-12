import type React from "react"
import type { Metadata } from "next"
import { Inter, Sora } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const sora = Sora({ subsets: ["latin"], variable: "--font-sora" })

export const metadata: Metadata = {
  title: "Kiriti Rama Sai Garimilla - Embedded Systems & Robotics Developer",
  description: "Proactive embedded systems developer and robotics enthusiast. Building innovative solutions through continuous learning and technical excellence.",
  keywords: ["embedded systems", "robotics", "Arduino", "YOLO", "electronics", "portfolio"],
  authors: [{ name: "Kiriti Rama Sai Garimilla" }],
  openGraph: {
    title: "Kiriti Rama Sai Garimilla - Embedded Systems & Robotics Developer",
    description: "Proactive embedded systems developer and robotics enthusiast. Building innovative solutions through continuous learning and technical excellence.",
    type: "website",
  },
    generator: 'senotron'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className={`${inter.variable} ${sora.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
