import { Providers } from './providers'
import './globals.css'

export const metadata = {
  title: 'Meme Generator',
  description: 'Create and share memes',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}

