import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { ThemeProvider } from '@/components/theme-provider'
import { MotionPreferencesProvider } from '@/components/portfolio/motion-preferences'
import { SiteHeader } from '@/components/portfolio/site-header'
import { ScrollChoreography } from '@/components/portfolio/scroll-choreography'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import '@/components/portfolio/sections.css'

const inter = localFont({ src: './fonts/inter-latin-variable.woff2', variable: '--font-inter', weight: '100 900', display: 'swap' })

export const metadata: Metadata = {
  title: 'Hassan El Khatoury | Java Backend Engineer',
  description: 'Computer Science Engineering student graduating in 2027. Oracle-certified Java developer with Spring Boot experience at MEF and full-stack work on MODEYA. Seeking a 2027 PFE internship.',
  metadataBase: new URL('https://hassanelkhatoury.me'),
  keywords: [
    'Hassan El Khatoury',
    'Java Backend Engineer',
    'Portfolio',
    'Distributed Systems',
    'Microservices',
    'Cloud-Native',
    'Spring Boot',
    'Oracle Certified',
  ],
  authors: [{ name: 'Hassan El Khatoury' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Hassan El Khatoury | Java Backend Engineer',
    description: 'Computer Science Engineering student graduating in 2027. Oracle-certified Java developer with Spring Boot experience at MEF and full-stack work on MODEYA. Seeking a 2027 PFE internship.',
    siteName: 'Hassan El Khatoury — Portfolio',
    images: [
      {
        url: '/api/og',
        width: 1200,
        height: 630,
        alt: 'Hassan El Khatoury — Java Backend Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hassan El Khatoury | Java Backend Engineer',
    description: 'Computer Science Engineering student graduating in 2027. Oracle-certified Java developer with Spring Boot experience at MEF and full-stack work on MODEYA. Seeking a 2027 PFE internship.',
    images: ['/api/og'],
  },
  icons: {
    icon: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#0A0F1C',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <head>
        <script
          id="portfolio-motion-preferences"
          dangerouslySetInnerHTML={{ __html: `(function(){var paused=false;try{paused=localStorage.getItem('portfolio-motion-paused-v1')==='true'}catch(e){}document.documentElement.dataset.motionPaused=String(paused||window.matchMedia('(prefers-reduced-motion: reduce)').matches)})()` }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Hassan El Khatoury",
              url: "https://hassanelkhatoury.me",
              jobTitle: "Java Backend Engineer",
              sameAs: [
                "https://github.com/hassan-elkhatoury",
                "https://www.linkedin.com/in/hasan-el-khatoury-5b9648292/",
              ],
              knowsAbout: [
                "Java",
                "Spring Boot",
                "Distributed Systems",
                "Microservices",
                "Docker",
                "MongoDB",
                "Oracle Cloud Infrastructure",
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased">
        <a
          href="#main-content"
          className="skip-content"
        >
          Skip to content
        </a>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          <MotionPreferencesProvider>
            <SiteHeader />
            {children}
            <ScrollChoreography />
          </MotionPreferencesProvider>
        </ThemeProvider>
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
