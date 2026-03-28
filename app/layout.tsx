import type { Metadata } from 'next'
import { Nunito, Fredoka } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const nunito = Nunito({ 
  subsets: ["latin"],
  variable: '--font-nunito'
})

const fredoka = Fredoka({ 
  subsets: ["latin"],
  variable: '--font-fredoka'
})

export const metadata: Metadata = {
  title: 'Burger Family | Burgers pour toute la famille',
  description: 'Venez decouvrir nos delicieux burgers, frites croustillantes et menus enfants. Un restaurant familial ou tout le monde trouve son bonheur !',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <body className={`${nunito.variable} ${fredoka.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
