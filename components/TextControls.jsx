'use client'

import { useState, useEffect } from 'react'
import './TextControls.css'

function TextControls({
  textElements,
  selectedTextIndex,
  onSelectText,
  onAddText,
  onUpdateText,
  onDeleteText,
  selectedText,
}) {
  const [textInput, setTextInput] = useState('')
  const [fontSize, setFontSize] = useState(40)
  const [textColor, setTextColor] = useState('#ffffff')

  useEffect(() => {
    if (selectedText) {
      setTextInput(selectedText.text)
      setFontSize(selectedText.fontSize)
      setTextColor(selectedText.color || '#ffffff')
    } else {
      setTextInput('')
      setFontSize(40)
      setTextColor('#ffffff')
    }
  }, [selectedText])

  const handleTextChange = (e) => {
    const newText = e.target.value
    setTextInput(newText)
    if (selectedTextIndex !== null) {
      onUpdateText(selectedTextIndex, { text: newText })
    }
  }

  const handleFontSizeChange = (e) => {
    const newSize = parseInt(e.target.value)
    setFontSize(newSize)
    if (selectedTextIndex !== null) {
      onUpdateText(selectedTextIndex, { fontSize: newSize })
    }
  }

  const handleColorChange = (e) => {
    const newColor = e.target.value
    setTextColor(newColor)
    if (selectedTextIndex !== null) {
      onUpdateText(selectedTextIndex, { color: newColor })
    }
  }

  const handleAddText = () => {
    onAddText()
  }

  const handleDeleteText = () => {
    if (selectedTextIndex !== null) {
      onDeleteText(selectedTextIndex)
    }
  }

  return (
    <div className="text-controls">
      <h3 className="controls-title">Text Controls</h3>
      
      <button className="add-text-button" onClick={handleAddText}>
        + Add Text
      </button>

      {textElements.length > 0 && (
        <div className="text-list">
          <h4>Text Elements:</h4>
          {textElements.map((text, index) => (
            <div
              key={text.id}
              className={`text-item ${index === selectedTextIndex ? 'selected' : ''}`}
              onClick={() => onSelectText(index)}
            >
              <span className="text-preview">
                {text.text || '(empty)'}
              </span>
            </div>
          ))}
        </div>
      )}

      {selectedText && (
        <div className="text-editor">
          <div className="control-group">
            <label htmlFor="text-input">Text Content:</label>
            <input
              id="text-input"
              type="text"
              value={textInput}
              onChange={handleTextChange}
              placeholder="Enter your text"
              className="text-input"
            />
          </div>

          <div className="control-group">
            <label htmlFor="font-size-slider">
              Font Size: {fontSize}px
            </label>
            <input
              id="font-size-slider"
              type="range"
              min="20"
              max="100"
              value={fontSize}
              onChange={handleFontSizeChange}
              className="font-size-slider"
            />
          </div>

          <div className="control-group">
            <label htmlFor="text-color-picker">Text Color:</label>
            <div className="color-picker-wrapper">
              <input
                id="text-color-picker"
                type="color"
                value={textColor}
                onChange={handleColorChange}
                className="color-picker"
              />
              <span className="color-value">{textColor}</span>
            </div>
          </div>

          <button className="delete-text-button" onClick={handleDeleteText}>
            Delete Text
          </button>
        </div>
      )}

      {!selectedText && textElements.length > 0 && (
        <p className="hint">Click on a text element above or on the canvas to edit it</p>
      )}
    </div>
  )
}

export default TextControls

