'use client'

import './DownloadButton.css'

function DownloadButton({ originalImage, textElements = [], imageElements = [] }) {
  const handleDownload = async () => {
    if (!originalImage) {
      alert('No image available')
      return
    }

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
          // Use the stored image if available and loaded, otherwise load from URL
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

      // Draw black stroke (border) - thicker border
      tempCtx.strokeStyle = 'black'
      tempCtx.lineWidth = fontSize / 5 // Thicker border (was fontSize / 10)
      tempCtx.lineJoin = 'round'
      tempCtx.miterLimit = 2
      tempCtx.strokeText(textElement.text, x, y)

      // Draw text fill with user-selected color
      tempCtx.fillStyle = textElement.color || '#ffffff'
      tempCtx.fillText(textElement.text, x, y)
    })
    
    // Convert to blob and download
    tempCanvas.toBlob((blob) => {
      if (blob) {
        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.href = url
        link.download = `meme-${Date.now()}.png`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
      }
    }, 'image/png')
  }

  return (
    <button className="download-button" onClick={handleDownload}>
      <span className="download-icon">⬇️</span>
      Download Meme
    </button>
  )
}

export default DownloadButton

