import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'AMZ Kutz | Premium Barbershop in Perivale, Greenford',
  description:
    'AMZ Kutz — Perivale\'s go-to barbershop for precision cuts, skin fades, beard trims and more. Walk-ins welcome. 18 Bilton Rd, Greenford UB6 7DS.',
  keywords: [
    'barbershop Perivale',
    'barber Greenford',
    'skin fade London',
    'haircut Greenford',
    'AMZ Kutz',
    'beard trim west london',
  ],
  openGraph: {
    title: 'AMZ Kutz | Premium Barbershop in Perivale, Greenford',
    description:
      'Precision cuts. Clean fades. Real craft. Visit AMZ Kutz at 18 Bilton Rd, Perivale.',
    url: 'https://amzkutz.co.uk',
    siteName: 'AMZ Kutz',
    locale: 'en_GB',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AMZ Kutz | Premium Barbershop',
    description: 'Precision cuts & clean fades in Perivale, Greenford.',
  },
  icons: {
    icon: '/favicon.ico',
  },
  metadataBase: new URL('https://amzkutz.co.uk'),
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
