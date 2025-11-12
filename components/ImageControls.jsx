'use client'

import { useState, useEffect, useRef } from 'react'
import './ImageControls.css'

function ImageControls({
  imageElements,
  selectedImageIndex,
  onSelectImage,
  onAddImage,
  onUpdateImage,
  onDeleteImage,
  selectedImage,
}) {
  const [width, setWidth] = useState(100)
  const [height, setHeight] = useState(100)
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (selectedImage) {
      setWidth(selectedImage.width)
      setHeight(selectedImage.height)
    } else {
      setWidth(100)
      setHeight(100)
    }
  }, [selectedImage])

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file && file.type.startsWith('image/')) {
      onAddImage(file)
    }
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleAddImage = () => {
    fileInputRef.current?.click()
  }

  const handleWidthChange = (e) => {
    const newWidth = parseInt(e.target.value)
    setWidth(newWidth)
    if (selectedImageIndex !== null) {
      onUpdateImage(selectedImageIndex, { width: newWidth })
    }
  }

  const handleHeightChange = (e) => {
    const newHeight = parseInt(e.target.value)
    setHeight(newHeight)
    if (selectedImageIndex !== null) {
      onUpdateImage(selectedImageIndex, { height: newHeight })
    }
  }

  const handleDeleteImage = () => {
    if (selectedImageIndex !== null) {
      onDeleteImage(selectedImageIndex)
    }
  }

  return (
    <div className="image-controls">
      <h3 className="controls-title">Image Controls</h3>
      
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
      
      <button className="add-image-button" onClick={handleAddImage}>
        + Add Image
      </button>

      {imageElements.length > 0 && (
        <div className="image-list">
          <h4>Image Elements:</h4>
          {imageElements.map((image, index) => (
            <div
              key={image.id}
              className={`image-item ${index === selectedImageIndex ? 'selected' : ''}`}
              onClick={() => onSelectImage(index)}
            >
              <div className="image-preview-wrapper">
                <img 
                  src={image.imageUrl} 
                  alt={`Overlay ${index + 1}`}
                  className="image-preview"
                />
              </div>
              <span className="image-label">Image {index + 1}</span>
            </div>
          ))}
        </div>
      )}

      {selectedImage && (
        <div className="image-editor">
          <div className="control-group">
            <label htmlFor="image-width-slider">
              Width: {Math.round(width)}px
            </label>
            <input
              id="image-width-slider"
              type="range"
              min="20"
              max="800"
              value={width}
              onChange={handleWidthChange}
              className="size-slider"
            />
          </div>

          <div className="control-group">
            <label htmlFor="image-height-slider">
              Height: {Math.round(height)}px
            </label>
            <input
              id="image-height-slider"
              type="range"
              min="20"
              max="800"
              value={height}
              onChange={handleHeightChange}
              className="size-slider"
            />
          </div>

          <button className="delete-image-button" onClick={handleDeleteImage}>
            Delete Image
          </button>
        </div>
      )}

      {!selectedImage && imageElements.length > 0 && (
        <p className="hint">Click on an image element above or on the canvas to edit it</p>
      )}
    </div>
  )
}

export default ImageControls

