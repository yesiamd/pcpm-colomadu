
const API_URL = import.meta.env.VITE_API_URL

export async function apiRequest(endpoint) {
  try {
    const response = await fetch(`${API_URL}${endpoint}`)

    if (!response.ok) {
      throw new Error(`Gagal mengambil data: ${response.status}`)
    }

    return await response.json()
  } catch (error) {
    console.error('API Error:', error)
    throw error
  }
}
