const API_URL = import.meta.env.VITE_API_URL

export function getImageUrl(imageUrl) {
  if (!imageUrl) return ''

  try {
    const image = new URL(imageUrl, API_URL)

    if (
      image.pathname.startsWith('/media/') &&
      (image.hostname === 'localhost' ||
        image.hostname === '127.0.0.1') &&
      image.port === '8000'
    ) {
      return image.pathname
    }

    return imageUrl
  } catch {
    return imageUrl
  }
}
