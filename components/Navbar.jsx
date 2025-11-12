'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Auth from './Auth'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-gray-900/80 border-b border-orange-500/20 shadow-lg shadow-orange-500/5">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-3">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <div className="relative">
              <div className="text-2xl md:text-3xl font-black bg-gradient-to-r from-primary-400 via-orange-400 to-red-400 bg-clip-text text-transparent transition-all duration-300 group-hover:scale-105">
                🎨 Meme Universe
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary-500/20 via-orange-500/20 to-red-500/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-2 md:gap-3">
            <Link 
              href="/" 
              className={`
                px-4 py-2 rounded-full font-semibold text-sm sm:text-base transition-all duration-300
                ${pathname === '/' 
                  ? 'bg-gradient-to-r from-primary-500 to-orange-500 text-white shadow-lg shadow-primary-500/50' 
                  : 'glass-effect text-gray-300 hover:text-white hover:bg-white/10'
                }
              `}
            >
              <span className="flex items-center gap-2">
                🏠 Home
              </span>
            </Link>
            <Link 
              href="/feed" 
              className={`
                px-4 py-2 rounded-full font-semibold text-sm sm:text-base transition-all duration-300
                ${pathname === '/feed' 
                  ? 'bg-gradient-to-r from-primary-500 to-orange-500 text-white shadow-lg shadow-primary-500/50' 
                  : 'glass-effect text-gray-300 hover:text-white hover:bg-white/10'
                }
              `}
            >
              <span className="flex items-center gap-2">
                📱 Feed
              </span>
            </Link>
            <Link 
              href="/editor" 
              className={`
                px-4 py-2 rounded-full font-semibold text-sm sm:text-base transition-all duration-300
                ${pathname === '/editor' 
                  ? 'bg-gradient-to-r from-primary-500 to-orange-500 text-white shadow-lg shadow-primary-500/50' 
                  : 'glass-effect text-gray-300 hover:text-white hover:bg-white/10'
                }
              `}
            >
              <span className="flex items-center gap-2">
                ✨ Editor
              </span>
            </Link>
          </div>

          {/* Auth Section */}
          <div className="ml-auto">
            <Auth />
          </div>
        </div>
      </div>
    </nav>
  )
}

