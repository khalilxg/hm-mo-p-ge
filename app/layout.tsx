import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import ClientLayout from "./ClientLayout"

export const metadata: Metadata = {
  title: "مرشد .. أول منصة للمساعد القانوني الذكي  في تونس",
  description: "مرشد .. أول منصة للمساعد القانوني الذكي  في تونس",
icons: {
icon: "/favicon.svg",
},
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <ClientLayout>{children}</ClientLayout>
}
