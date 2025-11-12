'use client'

import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { db } from '@/lib/db'
import Navbar from '@/components/Navbar'
import ImageUpload from '@/components/ImageUpload'
import MemeCanvas from '@/components/MemeCanvas'
import TextControls from '@/components/TextControls'
import ImageControls from '@/components/ImageControls'
import DownloadButton from '@/components/DownloadButton'
import PostButton from '@/components/PostButton'
import '../editor.css'

const parseStoredArray = (value, fallback = []) => {
  if (!value) return fallback
  try {
    const parsed = JSON.parse(value)
    return Array.isArray(parsed) ? parsed : fallback
  } catch (error) {
    console.warn('Failed to parse stored meme data', error)
    return fallback
  }
}

const hydrateImageElements = (elements) => {
  if (!Array.isArray(elements)) return []
  return elements
    .filter(Boolean)
    .map((element) => {
      const hydrated = { ...element }
      if (hydrated.imageUrl) {
        const img = new Image()
        img.crossOrigin = 'anonymous'
        img.src = hydrated.imageUrl
        hydrated.image = img
      } else {
        delete hydrated.image
      }
      return hydrated
    })
}

export default function EditorPage() {
  const searchParams = useSearchParams()
  const memeId = searchParams.get('memeId')

  const query = useMemo(() => {
    if (!memeId) {
      return {
        memes: {
          $: {
            limit: 0,
          },
        },
      }
    }

    return {
      memes: {
        $: {
          where: { id: memeId },
          limit: 1,
        },
      },
    }
  }, [memeId])

  const { data: memeData } = db.useQuery(query)

  const [imageFile, setImageFile] = useState(null)
  const [imageUrl, setImageUrl] = useState(null)
  const [textElements, setTextElements] = useState([])
  const [imageElements, setImageElements] = useState([])
  const [selectedTextIndex, setSelectedTextIndex] = useState(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(null)
  const [canvasRef, setCanvasRef] = useState(null)
  const [originalImage, setOriginalImage] = useState(null)
  const [prefillComplete, setPrefillComplete] = useState(false)

  useEffect(() => {
    setPrefillComplete(false)
  }, [memeId])

  useEffect(() => {
    if (!memeId || prefillComplete) return

    const memeRecord = memeData?.memes?.find((meme) => meme.id === memeId)
    if (!memeRecord) return

    const baseImageUrl = `data:image/png;base64,${memeRecord.imageData}`
    const storedText = parseStoredArray(memeRecord.textElements, [])
    const storedImages = hydrateImageElements(parseStoredArray(memeRecord.imageElements, []))

    setImageFile(null)
    setImageUrl(baseImageUrl)
    setTextElements(storedText)
    setImageElements(storedImages)
    setSelectedTextIndex(null)
    setSelectedImageIndex(null)
    setPrefillComplete(true)
  }, [memeId, memeData, prefillComplete])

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
    setImageFile(null)
    setImageUrl(imageUrl)
    setTextElements([])
    setImageElements([])
    setSelectedTextIndex(null)
    setSelectedImageIndex(null)
  }

  const addText = () => {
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
      color: '#ffffff',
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
      let x = 200
      let y = 100
      let width = 100
      let height = 100
      
      if (originalImage) {
        x = originalImage.width / 2
        y = originalImage.height / 2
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
      setSelectedTextIndex(null)
    }
    img.src = url
  }

  const updateImage = (index, updates) => {
    const newImageElements = [...imageElements]
    newImageElements[index] = { ...newImageElements[index], ...updates }
    setImageElements(newImageElements)
  }

  const deleteImage = (index) => {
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
    <>
      <Navbar />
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
                    setSelectedImageIndex(null)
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
                    setSelectedTextIndex(null)
                  }}
                  onAddImage={addImage}
                  onUpdateImage={updateImage}
                  onDeleteImage={deleteImage}
                  selectedImage={selectedImage}
                />
                <PostButton 
                  originalImage={originalImage}
                  textElements={textElements}
                  imageElements={imageElements}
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
    </>
  )
}

