import '../index.css';
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  title: {
    default: 'Siham Hadi · Frontend Engineer & Designer',
    template: '%s | Siham Hadi',
  },
  description:
    'Siham Hadi is a frontend engineer and designer. React, Next.js, UI/UX design and full-stack web applications. Explore selected creative projects and design work.',
  keywords: [
    'Siham Hadi',
    'Siham Hadi Developer',
    'Siham Hadi Designer',
    'Founder',
    'Frontend Engineer',
    'Design Engineer',
    'Product Engineer',
    'Software Developer',
    'Frontend Developer',
    'Web Developer',
    'UI/UX Designer',
    'JavaScript Developer',
    'React Developer',
    'Next.js Developer',
    'Portfolio',
    'Web Design',
    'Full Stack Developer',
  ],
  authors: [{ name: 'Siham Hadi', url: 'https://sihamhadi.com' }],
  creator: 'Siham Hadi',
  publisher: 'Siham Hadi',
  metadataBase: new URL('https://sihamhadi.com'),
  alternates: {
    canonical: 'https://sihamhadi.com',
  },
  openGraph: {
    type: 'profile',
    url: 'https://sihamhadi.com',
    title: 'Siham Hadi · Frontend Engineer & Designer',
    description:
      'Siham Hadi is a frontend engineer and designer. React, Next.js, UI/UX design and full-stack web applications. Explore selected creative projects and design work.',
    siteName: 'Siham Hadi',
    locale: 'en_US',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: 'Siham Hadi',
      },
    ],
    profile: {
      firstName: 'Siham',
      lastName: 'Hadi',
      username: 'sihamhadi',
    },
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Siham Hadi · Frontend Engineer & Designer',
    description:
      'Siham Hadi is a frontend engineer and designer. React, Next.js, UI/UX design and full-stack web applications.',
    images: ['/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="shortcut icon" href="/favicon.ico" type="image/x-icon" />
        <link rel="apple-touch-icon" href="/logo/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="author" content="Siham Hadi" />
        <meta name="designer" content="Siham Hadi" />
        <meta name="developer" content="Siham Hadi" />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
