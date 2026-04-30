import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'VKU FinTech - Ngành Công Nghệ Tài Chính',
  description: 'Chương trình đào tạo Công Nghệ Tài Chính tại Trường Đại học Công nghệ Thông tin và Truyền thông Việt Hàn',
  generator: 'v0.app',
  icons: {
    icon: '/vku-logo.png',
    apple: '/vku-logo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi" suppressHydrationWarning className="bg-background scroll-smooth">
      <body className={`${geist.className} font-sans antialiased bg-background text-foreground`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
