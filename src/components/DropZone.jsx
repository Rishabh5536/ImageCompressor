import React, { useCallback, useRef, useState } from 'react'

export default function DropZone({ onFilesSelected }) {
  const [isDragging, setIsDragging] = useState(false)
  const inputRef = useRef(null)

  const handleFiles = useCallback((list) => {
    const arr = Array.from(list).filter(f => f.type.startsWith('image/'))
    if (arr.length === 0) return
    onFilesSelected(arr)
  }, [onFilesSelected])

  const onDrop = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
    if (e.dataTransfer && e.dataTransfer.files) {
      handleFiles(e.dataTransfer.files)
    }
  }, [handleFiles])

  const onDragOver = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(true)
  }, [])

  const onDragLeave = useCallback((e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  const onPick = useCallback(() => {
    inputRef.current?.click()
  }, [])

  const onInputChange = useCallback((e) => {
    if (e.target.files) handleFiles(e.target.files)
    e.target.value = ''
  }, [handleFiles])

  return (
    <div
      className={`dropzone ${isDragging ? 'dragging' : ''}`}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onClick={onPick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onPick() }}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={onInputChange}
      />
      <div className="dropzone-inner">
        <strong>Drag & drop</strong> images here, or <span className="link">browse</span>
      </div>
    </div>
  )
}


