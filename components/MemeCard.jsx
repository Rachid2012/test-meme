'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { db } from '@/lib/db'
import UpvoteButton from './UpvoteButton'

export default function MemeCard({ meme }) {
  const router = useRouter()
  const [isModalOpen, setIsModalOpen] = useState(false)

  const { data } = db.useQuery({
    upvotes: {
      $: {
        where: { memeId: meme.id },
      },
    },
  })

  useEffect(() => {
    if (!isModalOpen) {
      document.body.style.removeProperty('overflow')
      return
    }

    document.body.style.setProperty('overflow', 'hidden')

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsModalOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.removeProperty('overflow')
    }
  }, [isModalOpen])

  const upvoteCount = data?.upvotes?.length || 0
  const createdAtLabel = new Date(meme.createdAt).toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric',
    year: 'numeric'
  })

  const handleReEdit = () => {
    setIsModalOpen(false)
    router.push(`/editor?memeId=${meme.id}`)
  }

  return (
    <>
      <div className="group relative glass-effect rounded-2xl overflow-hidden hover-lift">
        {/* Glow Effect on Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-orange-500/20 to-red-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
        
        {/* Image Container */}
        <button
          type="button"
          onClick={() => setIsModalOpen(true)}
          className="relative block w-full overflow-hidden bg-black/40 focus-visible:outline-none"
          aria-label="Open meme preview"
        >
          <img 
            src={`data:image/png;base64,${meme.imageData}`} 
            alt="Meme"
            className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105 cursor-zoom-in"
          />
          
          {/* Overlay Gradient */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Date Badge */}
          <div className="pointer-events-none absolute top-4 right-4 glass-effect px-3 py-1.5 rounded-full text-xs font-semibold text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            {createdAtLabel}
          </div>
        </button>

        {/* Footer with Upvote */}
        <div className="relative p-4 flex items-center justify-between bg-gradient-to-t from-black/20 to-transparent">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-orange-500 flex items-center justify-center text-sm font-bold">
              {meme.userId?.substring(0, 2).toUpperCase() || '?'}
            </div>
            <div className="text-sm text-gray-400">
              <span className="font-medium text-gray-300">Creator</span>
            </div>
          </div>
          
          <UpvoteButton memeId={meme.id} currentCount={upvoteCount} />
        </div>

        {/* Shine Effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
        </div>
      </div>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0"
            onClick={() => setIsModalOpen(false)}
          />

          <div className="relative z-10 max-w-5xl w-full space-y-6">
            <div className="relative rounded-3xl border border-white/10 bg-black/70 shadow-2xl shadow-black/50 overflow-hidden">
              <img
                src={`data:image/png;base64,${meme.imageData}`}
                alt="Meme"
                className="w-full max-h-[75vh] object-contain"
              />

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 flex items-center justify-center h-10 w-10 rounded-full bg-black/60 text-white text-lg font-bold transition-all duration-200 hover:bg-black/80"
                aria-label="Close preview"
              >
                ×
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span className="inline-flex h-2 w-2 rounded-full bg-primary-500"></span>
                <span>Created {createdAtLabel}</span>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleReEdit}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary-500 via-orange-500 to-red-400 px-5 py-2 font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary-500/40"
                >
                  ✏️ Re-Edit
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full px-5 py-2 font-semibold text-white glass-effect hover:bg-white/10 transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

