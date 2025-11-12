'use client'

import { useState } from 'react'
import { db } from '@/lib/db'
import { id, tx } from '@instantdb/react'

export default function UpvoteButton({ memeId, currentCount }) {
  const { user } = db.useAuth()
  const [isUpvoting, setIsUpvoting] = useState(false)

  const handleUpvote = async () => {
    if (!user) {
      alert('Please sign in to upvote memes')
      return
    }

    if (isUpvoting) return

    setIsUpvoting(true)
    try {
      await db.transact(
        tx.upvotes[id()].update({
          memeId,
          userId: user.id,
          createdAt: Date.now(),
        })
      )
    } catch (error) {
      console.error('Error upvoting:', error)
      alert('Error upvoting meme')
    } finally {
      setIsUpvoting(false)
    }
  }

  return (
    <button 
      onClick={handleUpvote}
      disabled={isUpvoting || !user}
      title={!user ? 'Sign in to upvote' : 'Upvote'}
      className={`
        group relative flex items-center gap-2 px-4 py-2 rounded-full font-bold
        transition-all duration-300
        ${user 
          ? 'bg-gradient-to-r from-primary-500/20 to-orange-500/20 hover:from-primary-500 hover:to-orange-500 border border-primary-500/50 hover:border-primary-400 hover:scale-110 hover:shadow-lg hover:shadow-primary-500/50' 
          : 'bg-gray-800/50 border border-gray-700 cursor-not-allowed opacity-50'
        }
        ${isUpvoting ? 'animate-pulse' : ''}
      `}
    >
      <span className={`text-lg transition-transform duration-300 ${user && 'group-hover:scale-125'}`}>
        ⬆️
      </span>
      <span className="text-sm font-bold text-white">
        {currentCount}
      </span>
      
      {/* Ripple effect on click */}
      {isUpvoting && (
        <span className="absolute inset-0 rounded-full bg-primary-500/50 animate-ping"></span>
      )}
    </button>
  )
}

