import './globals.css'

export const metadata = {
  title: 'Joel Simon',
  description: 'Computer Science graduate & full-stack developer. Building things that live on the internet.',
  keywords: ['developer', 'portfolio', 'full-stack', 'computer science', 'react', 'next.js'],

  icons: {
    icon: {
      url: '/favicon.svg',
      type: 'image/svg+xml',
    },
  },

  openGraph: {
    title: 'Joel Simon',
    description: 'Full-stack developer & CS graduate.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}