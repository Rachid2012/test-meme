'use client'

import { useEffect, useRef, useState } from 'react'
import './MemeCanvas.css'

function MemeCanvas({
  imageUrl,
  textElements = [],
  imageElements = [],
  selectedTextIndex,
  selectedImageIndex,
  onTextUpdate,
  onImageUpdate,
  onSelectText,
  onSelectImage,
  setCanvasRef,
  setOriginalImage,
}) {
  const canvasRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [dragIndex, setDragIndex] = useState(null)
  const [dragType, setDragType] = useState(null) // 'text' or 'image'
  const [hoverIndex, setHoverIndex] = useState(null)
  const [hoverType, setHoverType] = useState(null) // 'text' or 'image'
  const imageRef = useRef(null)
  const overlayImageRefs = useRef({})

  useEffect(() => {
    setCanvasRef(canvasRef.current)
  }, [setCanvasRef])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const img = new Image()
    img.crossOrigin = 'anonymous'

    img.onload = () => {
      imageRef.current = img
      if (setOriginalImage) {
        setOriginalImage(img)
      }
      // Set canvas size to match image, but limit max width/height for display
      const maxWidth = 800
      const maxHeight = 600
      let width = img.width
      let height = img.height

      if (width > maxWidth) {
        height = (height * maxWidth) / width
        width = maxWidth
      }
      if (height > maxHeight) {
        width = (width * maxHeight) / height
        height = maxHeight
      }

      canvas.width = width
      canvas.height = height
      drawCanvas()
    }

    img.src = imageUrl

    return () => {
      img.onload = null
    }
  }, [imageUrl])

  // Load overlay images
  useEffect(() => {
    imageElements.forEach((imageElement) => {
      if (!overlayImageRefs.current[imageElement.id] && imageElement.imageUrl) {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.onload = () => {
          overlayImageRefs.current[imageElement.id] = img
          drawCanvas()
        }
        img.src = imageElement.imageUrl
      }
    })
    // Clean up removed images
    const currentIds = new Set(imageElements.map(img => img.id))
    Object.keys(overlayImageRefs.current).forEach(id => {
      if (!currentIds.has(parseInt(id))) {
        delete overlayImageRefs.current[id]
      }
    })
  }, [imageElements])

  useEffect(() => {
    drawCanvas()
  }, [textElements, imageElements, selectedTextIndex, selectedImageIndex])

  const drawCanvas = () => {
    const canvas = canvasRef.current
    if (!canvas || !imageRef.current) return

    const ctx = canvas.getContext('2d')
    const img = imageRef.current

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw base image
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

    const scaleX = canvas.width / img.width
    const scaleY = canvas.height / img.height

    // Draw image overlays
    imageElements.forEach((imageElement, index) => {
      // Use image from element if available, otherwise use ref
      const overlayImg = imageElement.image || overlayImageRefs.current[imageElement.id]
      if (!overlayImg || !overlayImg.complete) return

      const x = imageElement.x * scaleX
      const y = imageElement.y * scaleY
      const width = imageElement.width * scaleX
      const height = imageElement.height * scaleY

      // Draw image overlay
      ctx.drawImage(overlayImg, x, y, width, height)

      // Draw selection indicator
      if (index === selectedImageIndex) {
        ctx.strokeStyle = '#ff6b35'
        ctx.lineWidth = 3
        ctx.setLineDash([5, 5])
        ctx.strokeRect(x - 5, y - 5, width + 10, height + 10)
        ctx.setLineDash([])
      }
    })

    // Draw text elements
    textElements.forEach((textElement, index) => {
      const x = textElement.x * scaleX
      const y = textElement.y * scaleY
      const fontSize = textElement.fontSize * Math.min(scaleX, scaleY)

      ctx.font = `bold ${fontSize}px Arial`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      // Draw black stroke (border) - thicker border
      ctx.strokeStyle = 'black'
      ctx.lineWidth = fontSize / 5 // Thicker border
      ctx.lineJoin = 'round'
      ctx.miterLimit = 2
      ctx.strokeText(textElement.text, x, y)

      // Draw text fill with user-selected color
      ctx.fillStyle = textElement.color || '#ffffff'
      ctx.fillText(textElement.text, x, y)

      // Draw selection indicator
      if (index === selectedTextIndex) {
        const metrics = ctx.measureText(textElement.text)
        const textWidth = metrics.width
        const textHeight = fontSize
        ctx.strokeStyle = '#ff6b35'
        ctx.lineWidth = 3
        ctx.setLineDash([5, 5])
        ctx.strokeRect(
          x - textWidth / 2 - 10,
          y - textHeight / 2 - 10,
          textWidth + 20,
          textHeight + 20
        )
        ctx.setLineDash([])
      }
    })
  }

  const getImageAtPosition = (x, y) => {
    const canvas = canvasRef.current
    if (!canvas || !imageRef.current) return null

    const img = imageRef.current
    const scaleX = canvas.width / img.width
    const scaleY = canvas.height / img.height

    // Check each image element (in reverse order to select top-most)
    for (let i = imageElements.length - 1; i >= 0; i--) {
      const imageElement = imageElements[i]
      const imgX = imageElement.x * scaleX
      const imgY = imageElement.y * scaleY
      const imgWidth = imageElement.width * scaleX
      const imgHeight = imageElement.height * scaleY

      if (
        x >= imgX &&
        x <= imgX + imgWidth &&
        y >= imgY &&
        y <= imgY + imgHeight
      ) {
        return i
      }
    }
    return null
  }

  const getTextAtPosition = (x, y) => {
    const canvas = canvasRef.current
    if (!canvas || !imageRef.current) return null

    const ctx = canvas.getContext('2d')
    const img = imageRef.current
    const scaleX = canvas.width / img.width
    const scaleY = canvas.height / img.height

    // Check each text element (in reverse order to select top-most)
    for (let i = textElements.length - 1; i >= 0; i--) {
      const textElement = textElements[i]
      const fontSize = textElement.fontSize * Math.min(scaleX, scaleY)
      const textX = textElement.x * scaleX
      const textY = textElement.y * scaleY

      ctx.font = `bold ${fontSize}px Arial`
      const metrics = ctx.measureText(textElement.text)
      const textWidth = metrics.width
      const textHeight = fontSize

      if (
        x >= textX - textWidth / 2 - 10 &&
        x <= textX + textWidth / 2 + 10 &&
        y >= textY - textHeight / 2 - 10 &&
        y <= textY + textHeight / 2 + 10
      ) {
        return i
      }
    }
    return null
  }

  const handleMouseDown = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check images first (they're drawn on top)
    const imageIndex = getImageAtPosition(x, y)
    if (imageIndex !== null) {
      setIsDragging(true)
      setDragIndex(imageIndex)
      setDragType('image')
      setDragStart({ x, y })
      onSelectImage(imageIndex)
      return
    }

    // Then check text
    const textIndex = getTextAtPosition(x, y)
    if (textIndex !== null) {
      setIsDragging(true)
      setDragIndex(textIndex)
      setDragType('text')
      setDragStart({ x, y })
      onSelectText(textIndex)
      return
    }

    // Deselect both if clicking on empty space
    onSelectText(null)
    onSelectImage(null)
  }

  const handleMouseMove = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    if (isDragging && dragIndex !== null && dragType && imageRef.current) {
      const img = imageRef.current
      const scaleX = img.width / canvas.width
      const scaleY = img.height / canvas.height

      const deltaX = (x - dragStart.x) * scaleX
      const deltaY = (y - dragStart.y) * scaleY

      if (dragType === 'text') {
        const currentText = textElements[dragIndex]
        const newX = Math.max(0, Math.min(img.width, currentText.x + deltaX))
        const newY = Math.max(0, Math.min(img.height, currentText.y + deltaY))
        onTextUpdate(dragIndex, { x: newX, y: newY })
      } else if (dragType === 'image') {
        const currentImage = imageElements[dragIndex]
        const newX = Math.max(0, Math.min(img.width - currentImage.width, currentImage.x + deltaX))
        const newY = Math.max(0, Math.min(img.height - currentImage.height, currentImage.y + deltaY))
        onImageUpdate(dragIndex, { x: newX, y: newY })
      }
      setDragStart({ x, y })
    } else {
      // Check for hover (images first, then text)
      const imageIndex = getImageAtPosition(x, y)
      if (imageIndex !== null) {
        setHoverIndex(imageIndex)
        setHoverType('image')
      } else {
        const textIndex = getTextAtPosition(x, y)
        setHoverIndex(textIndex)
        setHoverType(textIndex !== null ? 'text' : null)
      }
    }
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    setDragIndex(null)
    setDragType(null)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
    setDragIndex(null)
    setDragType(null)
    setHoverIndex(null)
    setHoverType(null)
  }

  return (
    <div className="meme-canvas-container">
      <canvas
        ref={canvasRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
        className="meme-canvas"
        style={{ 
          cursor: isDragging 
            ? 'grabbing' 
            : (hoverIndex !== null ? 'grab' : 'default') 
        }}
      />
    </div>
  )
}

export default MemeCanvas

