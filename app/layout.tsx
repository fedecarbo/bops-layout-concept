import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Planning Portal - Case Officer Dashboard",
  description: "Planning application assessment portal for case officers",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full bg-white">
      <body className="h-full">{children}</body>
    </html>
  )
}
