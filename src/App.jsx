import { useState } from 'react'
import ImageUpload from './components/ImageUpload'
import MemeCanvas from './components/MemeCanvas'
import TextControls from './components/TextControls'
import ImageControls from './components/ImageControls'
import DownloadButton from './components/DownloadButton'
import './App.css'

function App() {
  const [imageFile, setImageFile] = useState(null)
  const [imageUrl, setImageUrl] = useState(null)
  const [textElements, setTextElements] = useState([])
  const [imageElements, setImageElements] = useState([])
  const [selectedTextIndex, setSelectedTextIndex] = useState(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(null)
  const [canvasRef, setCanvasRef] = useState(null)
  const [originalImage, setOriginalImage] = useState(null)

  const handleImageUpload = (file) => {
    setImageFile(file)
    const url = URL.createObjectURL(file)
    setImageUrl(url)
    setTextElements([])
    setImageElements([])
    setSelectedTextIndex(null)
    setSelectedImageIndex(null)
  }

  const handleTemplateSelect = (imageUrl) => {
    setImageFile(null) // Clear file when using template
    setImageUrl(imageUrl)
    setTextElements([])
    setImageElements([])
    setSelectedTextIndex(null)
    setSelectedImageIndex(null)
  }

  const addText = () => {
    // Calculate initial position - center of image if available, otherwise use defaults
    let x = 200
    let y = 100
    if (originalImage) {
      x = originalImage.width / 2
      y = originalImage.height / 2
    }
    
    const newText = {
      id: Date.now(),
      text: 'Your Text Here',
      x: x,
      y: y,
      fontSize: 40,
      color: '#ffffff', // Default white color
    }
    setTextElements([...textElements, newText])
    setSelectedTextIndex(textElements.length)
  }

  const updateText = (index, updates) => {
    const newTextElements = [...textElements]
    newTextElements[index] = { ...newTextElements[index], ...updates }
    setTextElements(newTextElements)
  }

  const deleteText = (index) => {
    const newTextElements = textElements.filter((_, i) => i !== index)
    setTextElements(newTextElements)
    if (selectedTextIndex === index) {
      setSelectedTextIndex(null)
    } else if (selectedTextIndex > index) {
      setSelectedTextIndex(selectedTextIndex - 1)
    }
  }

  const addImage = (file) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      // Calculate initial position - center of image if available, otherwise use defaults
      let x = 200
      let y = 100
      let width = 100
      let height = 100
      
      if (originalImage) {
        x = originalImage.width / 2
        y = originalImage.height / 2
        // Scale image to fit if it's too large
        const maxSize = Math.min(originalImage.width, originalImage.height) * 0.3
        if (img.width > img.height) {
          width = Math.min(maxSize, img.width)
          height = (img.height / img.width) * width
        } else {
          height = Math.min(maxSize, img.height)
          width = (img.width / img.height) * height
        }
      } else {
        width = img.width
        height = img.height
      }
      
      const newImage = {
        id: Date.now(),
        imageUrl: url,
        image: img,
        x: x - width / 2,
        y: y - height / 2,
        width: width,
        height: height,
        originalWidth: img.width,
        originalHeight: img.height,
      }
      setImageElements(prev => {
        const updated = [...prev, newImage]
        setSelectedImageIndex(updated.length - 1)
        return updated
      })
      setSelectedTextIndex(null) // Deselect text when adding image
    }
    img.src = url
  }

  const updateImage = (index, updates) => {
    const newImageElements = [...imageElements]
    newImageElements[index] = { ...newImageElements[index], ...updates }
    setImageElements(newImageElements)
  }

  const deleteImage = (index) => {
    // Revoke object URL to free memory
    if (imageElements[index].imageUrl) {
      URL.revokeObjectURL(imageElements[index].imageUrl)
    }
    const newImageElements = imageElements.filter((_, i) => i !== index)
    setImageElements(newImageElements)
    if (selectedImageIndex === index) {
      setSelectedImageIndex(null)
    } else if (selectedImageIndex > index) {
      setSelectedImageIndex(selectedImageIndex - 1)
    }
  }

  const selectedText = selectedTextIndex !== null ? textElements[selectedTextIndex] : null
  const selectedImage = selectedImageIndex !== null ? imageElements[selectedImageIndex] : null

  return (
    <div className="app">
      <h1 className="app-title">Meme Generator</h1>
      <div className="app-container">
        <div className="controls-panel">
          <ImageUpload 
            onImageUpload={handleImageUpload} 
            onTemplateSelect={handleTemplateSelect}
          />
          {imageUrl && (
            <>
              <TextControls
                textElements={textElements}
                selectedTextIndex={selectedTextIndex}
                onSelectText={(index) => {
                  setSelectedTextIndex(index)
                  setSelectedImageIndex(null) // Deselect image when selecting text
                }}
                onAddText={addText}
                onUpdateText={updateText}
                onDeleteText={deleteText}
                selectedText={selectedText}
              />
              <ImageControls
                imageElements={imageElements}
                selectedImageIndex={selectedImageIndex}
                onSelectImage={(index) => {
                  setSelectedImageIndex(index)
                  setSelectedTextIndex(null) // Deselect text when selecting image
                }}
                onAddImage={addImage}
                onUpdateImage={updateImage}
                onDeleteImage={deleteImage}
                selectedImage={selectedImage}
              />
              <DownloadButton 
                originalImage={originalImage}
                textElements={textElements}
                imageElements={imageElements}
              />
            </>
          )}
        </div>
        <div className="canvas-panel">
          {imageUrl ? (
            <MemeCanvas
              imageUrl={imageUrl}
              textElements={textElements}
              imageElements={imageElements}
              selectedTextIndex={selectedTextIndex}
              selectedImageIndex={selectedImageIndex}
              onTextUpdate={updateText}
              onImageUpdate={updateImage}
              onSelectText={(index) => {
                setSelectedTextIndex(index)
                setSelectedImageIndex(null)
              }}
              onSelectImage={(index) => {
                setSelectedImageIndex(index)
                setSelectedTextIndex(null)
              }}
              setCanvasRef={setCanvasRef}
              setOriginalImage={setOriginalImage}
            />
          ) : (
            <div className="placeholder">
              <p>Upload an image to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

