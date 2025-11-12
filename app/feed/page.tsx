'use client'

import { db } from '@/lib/db'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import MemeCard from '@/components/MemeCard'

export default function FeedPage() {
  const { data, isLoading, error } = db.useQuery({
    memes: {},
  })

  if (isLoading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen pt-24 pb-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-primary-500/20 border-t-primary-500 rounded-full animate-spin"></div>
                <div className="absolute inset-0 w-20 h-20 border-4 border-orange-500/20 border-t-orange-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
              </div>
              <p className="mt-8 text-xl text-gray-400 animate-pulse">Loading memes...</p>
            </div>
          </div>
        </div>
      </>
    )
  }

  if (error) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen pt-24 pb-16 px-4">
          <div className="max-w-7xl mx-auto">
            <div className="glass-effect rounded-3xl p-8 text-center">
              <div className="text-6xl mb-4">⚠️</div>
              <h2 className="text-2xl font-bold text-red-400 mb-2">Oops! Something went wrong</h2>
              <p className="text-gray-400">{error.message}</p>
            </div>
          </div>
        </div>
      </>
    )
  }

  const memes = (data?.memes || []).sort((a, b) => b.createdAt - a.createdAt)

  return (
    <>
      <Navbar />
      
      {/* Animated Background Orbs - More Vibrant */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-br from-orange-500/30 via-red-500/20 to-transparent rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-bl from-primary-500/25 via-orange-600/15 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-gradient-to-tr from-red-500/30 via-orange-500/20 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/2 left-1/4 w-80 h-80 bg-gradient-to-tl from-primary-400/20 to-transparent rounded-full blur-2xl animate-float" style={{ animationDelay: '3s' }}></div>
        <div className="absolute bottom-1/4 right-1/3 w-72 h-72 bg-gradient-to-br from-orange-400/25 to-transparent rounded-full blur-3xl animate-float" style={{ animationDelay: '5s' }}></div>
      </div>

      <div className="relative min-h-screen pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-block mb-6">
              <div className="relative">
                <h1 className="text-7xl md:text-8xl font-black bg-gradient-to-r from-primary-400 via-orange-400 to-red-400 bg-clip-text text-transparent animate-gradient mb-4">
                  Community Feed
                </h1>
                <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 via-orange-500 to-red-500 rounded-lg blur-2xl opacity-20 animate-pulse"></div>
              </div>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">
              Discover the <span className="text-primary-400 font-bold">funniest</span>, 
              <span className="text-orange-400 font-bold"> most viral</span>, and 
              <span className="text-red-400 font-bold"> trending memes</span> from our creative community
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center items-center">
              <Link 
                href="/editor"
                className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 via-orange-500 to-red-500 rounded-full font-bold text-lg text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/50"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span>🚀</span> Create Your Meme
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-red-500 via-orange-500 to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Link>
              
              <div className="glass-effect px-6 py-3 rounded-full flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-gray-300 font-semibold">{memes.length} Memes Live</span>
              </div>
            </div>
          </div>

          {/* Memes Grid or Empty State */}
          {memes.length === 0 ? (
            <div className="animate-slide-up">
              <div className="glass-effect rounded-3xl p-16 text-center max-w-2xl mx-auto">
                <div className="text-8xl mb-6 animate-float">🎨</div>
                <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-400 to-orange-400 bg-clip-text text-transparent">
                  No Memes Yet!
                </h2>
                <p className="text-xl text-gray-400 mb-8">
                  Be the legendary first creator in this universe. Your meme could be the one that starts it all!
                </p>
                <Link 
                  href="/editor"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-500 to-orange-500 rounded-full font-bold text-lg hover:scale-105 transition-transform duration-300"
                >
                  <span>✨</span> Create First Meme
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Stats Bar */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
                <div className="glass-effect rounded-2xl p-6 text-center hover-lift">
                  <div className="text-4xl mb-2">🔥</div>
                  <div className="text-3xl font-bold text-primary-400">{memes.length}</div>
                  <div className="text-gray-400 font-medium">Total Memes</div>
                </div>
                <div className="glass-effect rounded-2xl p-6 text-center hover-lift">
                  <div className="text-4xl mb-2">⚡</div>
                  <div className="text-3xl font-bold text-orange-400">
                    {memes.filter(m => Date.now() - m.createdAt < 24 * 60 * 60 * 1000).length}
                  </div>
                  <div className="text-gray-400 font-medium">New Today</div>
                </div>
                <div className="glass-effect rounded-2xl p-6 text-center hover-lift">
                  <div className="text-4xl mb-2">👑</div>
                  <div className="text-3xl font-bold text-red-400">Trending</div>
                  <div className="text-gray-400 font-medium">Hot Right Now</div>
                </div>
              </div>

              {/* Memes Masonry Grid */}
              <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
                {memes.map((meme, index) => (
                  <div 
                    key={meme.id} 
                    className="break-inside-avoid animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <MemeCard meme={meme} />
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}

