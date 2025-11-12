import React, { useMemo } from 'react'

export default function ResultItem({ result }) {
  const sizeInfo = useMemo(() => {
    const originalKb = result.original.size / 1024
    const compressedKb = result.compressed.size / 1024
    const saved = Math.max(0, originalKb - compressedKb)
    const savedPct = originalKb > 0 ? (saved / originalKb) * 100 : 0
    return {
      originalKb: originalKb.toFixed(1),
      compressedKb: compressedKb.toFixed(1),
      savedKb: saved.toFixed(1),
      savedPct: savedPct.toFixed(0)
    }
  }, [result])

  const onDownload = () => {
    const a = document.createElement('a')
    const ext = result.type === 'image/jpeg' ? 'jpg' : result.type === 'image/png' ? 'png' : result.type === 'image/webp' ? 'webp' : 'img'
    a.href = result.url
    a.download = result.original.name.replace(/\.[^.]+$/, '') + `-compressed.${ext}`
    document.body.appendChild(a)
    a.click()
    a.remove()
  }

  return (
    <div className="result-item">
      <img src={result.url} alt={result.original.name} className="result-thumb" />
      <div className="result-meta">
        <div className="name" title={result.original.name}>{result.original.name}</div>
        <div className="size-row">
          <span>Original: {sizeInfo.originalKb} KB</span>
          <span>Compressed: {sizeInfo.compressedKb} KB</span>
        </div>
        <div className="save-row">
          <span>Saved: {sizeInfo.savedKb} KB ({sizeInfo.savedPct}%)</span>
          <span>{result.width}×{result.height}</span>
        </div>
      </div>
      <div className="result-actions">
        <button onClick={onDownload}>Download</button>
      </div>
    </div>
  )
}


