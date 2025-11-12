'use client'

import { useState } from 'react'
import { db } from '@/lib/db'
import { id, tx } from '@instantdb/react'
import './PostButton.css'

export default function PostButton({ originalImage, textElements = [], imageElements = [] }) {
  const { user } = db.useAuth()
  const [isPosting, setIsPosting] = useState(false)

  const handlePost = async () => {
    if (!user) {
      alert('Please sign in to post memes')
      return
    }

    if (!originalImage) {
      alert('No image available')
      return
    }

    if (isPosting) return

    setIsPosting(true)
    try {
      // Create a temporary canvas at full image resolution
      const tempCanvas = document.createElement('canvas')
      const tempCtx = tempCanvas.getContext('2d')
      
      // Set canvas to original image dimensions
      tempCanvas.width = originalImage.width
      tempCanvas.height = originalImage.height
      
      // Draw the original image
      tempCtx.drawImage(originalImage, 0, 0)
      
      // Draw all image overlays at full resolution
      for (const imageElement of imageElements) {
        if (imageElement.imageUrl) {
          try {
            let imgToDraw = imageElement.image
            if (!imgToDraw || !imgToDraw.complete) {
              imgToDraw = await new Promise((resolve, reject) => {
                const img = new Image()
                img.crossOrigin = 'anonymous'
                img.onload = () => resolve(img)
                img.onerror = reject
                img.src = imageElement.imageUrl
              })
            }
            
            const x = imageElement.x
            const y = imageElement.y
            const width = imageElement.width
            const height = imageElement.height
            
            tempCtx.drawImage(imgToDraw, x, y, width, height)
          } catch (error) {
            console.error('Error loading overlay image:', error)
          }
        }
      }
      
      // Draw all text elements at full resolution
      textElements.forEach((textElement) => {
        const fontSize = textElement.fontSize
        const x = textElement.x
        const y = textElement.y

        tempCtx.font = `bold ${fontSize}px Arial`
        tempCtx.textAlign = 'center'
        tempCtx.textBaseline = 'middle'

        tempCtx.strokeStyle = 'black'
        tempCtx.lineWidth = fontSize / 5
        tempCtx.lineJoin = 'round'
        tempCtx.miterLimit = 2
        tempCtx.strokeText(textElement.text, x, y)

        tempCtx.fillStyle = textElement.color || '#ffffff'
        tempCtx.fillText(textElement.text, x, y)
      })
      
      // Convert to base64
      const imageData = tempCanvas.toDataURL('image/png').split(',')[1]
      
      // Store in database
      await db.transact(
        tx.memes[id()].update({
          userId: user.id,
          imageData,
          textElements: JSON.stringify(textElements),
          imageElements: JSON.stringify(imageElements),
          createdAt: Date.now(),
          upvoteCount: 0,
        })
      )

      alert('Meme posted successfully!')
    } catch (error) {
      console.error('Error posting meme:', error)
      alert('Error posting meme: ' + error.message)
    } finally {
      setIsPosting(false)
    }
  }

  return (
    <button 
      className="post-button" 
      onClick={handlePost}
      disabled={isPosting || !user}
    >
      <span className="post-icon">📤</span>
      {isPosting ? 'Posting...' : 'Post Meme'}
    </button>
  )
}

