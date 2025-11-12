function getTargetMime(originalType, requested) {
  if (requested && requested !== 'auto') return requested
  if (originalType === 'image/png' || originalType === 'image/webp' || originalType === 'image/jpeg') return originalType
  return 'image/jpeg'
}

function calculateTargetSize(origW, origH, maxW, maxH) {
  if (!maxW && !maxH) return { width: origW, height: origH }
  const ratio = origW / origH
  let width = origW
  let height = origH
  if (maxW && width > maxW) {
    width = maxW
    height = Math.round(width / ratio)
  }
  if (maxH && height > maxH) {
    height = maxH
    width = Math.round(height * ratio)
  }
  return { width, height }
}

export async function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result)
    reader.onerror = reject
    reader.readAsDataURL(blob)
  })
}

export async function compressImageFile(file, options) {
  const { quality = 0.8, maxWidth = 0, maxHeight = 0, format = 'auto' } = options || {}

  const img = document.createElement('img')
  const url = URL.createObjectURL(file)
  try {
    await new Promise((resolve, reject) => {
      img.onload = () => resolve()
      img.onerror = reject
      img.src = url
    })
    const { width: targetW, height: targetH } = calculateTargetSize(img.naturalWidth, img.naturalHeight, maxWidth, maxHeight)

    const canvas = document.createElement('canvas')
    canvas.width = targetW
    canvas.height = targetH
    const ctx = canvas.getContext('2d')
    ctx.drawImage(img, 0, 0, targetW, targetH)

    const targetType = getTargetMime(file.type, format)
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, targetType, quality))

    if (!blob) throw new Error('Failed to create blob')
    const outUrl = URL.createObjectURL(blob)
    return { blob, url: outUrl, width: targetW, height: targetH, type: targetType }
  } finally {
    URL.revokeObjectURL(url)
  }
}


