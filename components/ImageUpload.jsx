'use client'

import { useRef } from 'react'
import './ImageUpload.css'

// List of template images from the assets folder
const templateImages = [
  '/assets/18b09b182e00be4af34ad4265a50e3c4.jpg',
  '/assets/1c1f4f27b86592558420fb6a6426655e.jpg',
  '/assets/20232c062a7a5cd95ec92940c4d630cf.jpg',
  '/assets/24194bc6475b38546ef939e7b8450fe3.jpg',
  '/assets/39908b1fc8cba19ead56e5600e73dcae.jpg',
  '/assets/4561c29071529e68049871176e8fe96e.jpg',
  '/assets/45a31bcbb25f5c105b20dd3a1619757d.jpg',
  '/assets/49f9a8a678f1ae9e593133566576c4e0.jpg',
  '/assets/6af070cf2c3bc0b1e325c7e48573a57f.jpg',
  '/assets/76760fd62f9e4675fef209d17f040c06.jpg',
  '/assets/76d0a7eaef1415a6e0c9b3c3ea82ec1d.jpg',
  '/assets/80ca9be923541cb07a0e17d743f6d703.jpg',
  '/assets/89fa3324a441caca94b299c46cd2f5ab.jpg',
  '/assets/a17702000bad5842b4087a78000364ee.jpg',
  '/assets/ae01584c892b65fb04361c34fc50bc1c.jpg',
  '/assets/b27088cf44c42aaeec490ab5a0034d77.jpg',
  '/assets/b9a9b7342627ce2d55b584b01085e48d.jpg',
  '/assets/e2f7d657e2a0b50ac252d3a73f9f6013.jpg',
  '/assets/sponspop.jpg',
]

function ImageUpload({ onImageUpload, onTemplateSelect }) {
  const fileInputRef = useRef(null)

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file && file.type.startsWith('image/')) {
      onImageUpload(file)
    } else {
      alert('Please select a valid image file')
    }
  }

  const handleButtonClick = () => {
    fileInputRef.current?.click()
  }

  const handleTemplateClick = (imagePath) => {
    if (onTemplateSelect) {
      onTemplateSelect(imagePath)
    }
  }

  return (
    <div className="image-upload">
      <h3 className="section-title">Choose a Template</h3>
      <div className="template-gallery">
        {templateImages.map((imagePath, index) => (
          <div
            key={index}
            className="template-item"
            onClick={() => handleTemplateClick(imagePath)}
            title="Click to use this template"
          >
            <img src={imagePath} alt={`Template ${index + 1}`} />
          </div>
        ))}
      </div>
      
      <div className="upload-section">
        <div className="divider">
          <span>OR</span>
        </div>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          style={{ display: 'none' }}
        />
        <button className="upload-button" onClick={handleButtonClick}>
          <span className="upload-icon">📷</span>
          Upload Your Own Image
        </button>
      </div>
    </div>
  )
}

export default ImageUpload

