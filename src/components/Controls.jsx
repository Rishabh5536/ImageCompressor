import React, { useCallback } from 'react'

export default function Controls({ options, onChange, disabled }) {
  const onQuality = useCallback((e) => {
    const q = Number(e.target.value)
    onChange({ ...options, quality: q })
  }, [options, onChange])

  const onMaxWidth = useCallback((e) => {
    const v = Number(e.target.value) || 0
    onChange({ ...options, maxWidth: v })
  }, [options, onChange])

  const onMaxHeight = useCallback((e) => {
    const v = Number(e.target.value) || 0
    onChange({ ...options, maxHeight: v })
  }, [options, onChange])

  const onFormat = useCallback((e) => {
    onChange({ ...options, format: e.target.value })
  }, [options, onChange])

  return (
    <div className="controls" aria-disabled={disabled}>
      <div className="control-group">
        <label>Quality: {Math.round(options.quality * 100)}%</label>
        <input type="range" min="0.1" max="1" step="0.05" value={options.quality} onChange={onQuality} disabled={disabled} />
      </div>

      <div className="control-group">
        <label>Max Width (px)</label>
        <input type="number" min="0" placeholder="e.g. 1920" value={options.maxWidth} onChange={onMaxWidth} disabled={disabled} />
      </div>

      <div className="control-group">
        <label>Max Height (px)</label>
        <input type="number" min="0" placeholder="e.g. 1080" value={options.maxHeight} onChange={onMaxHeight} disabled={disabled} />
      </div>

      <div className="control-group">
        <label>Format</label>
        <select value={options.format} onChange={onFormat} disabled={disabled}>
          <option value="auto">Auto</option>
          <option value="image/jpeg">JPEG</option>
          <option value="image/png">PNG</option>
          <option value="image/webp">WebP</option>
        </select>
      </div>
    </div>
  )
}


