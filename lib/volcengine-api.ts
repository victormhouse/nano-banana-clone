interface ImageGenerationRequest {
  prompt: string
  image?: string
  size?: "2K" | "1080P" | "720P"
  sequential_image_generation?: "enabled" | "disabled"
  stream?: boolean
  response_format?: "url" | "b64_json"
  watermark?: boolean
}

interface ImageGenerationResponse {
  created: number
  data: Array<{
    url: string
    b64_json?: string
    revised_prompt?: string
  }>
}

export async function generateImage(request: ImageGenerationRequest): Promise<ImageGenerationResponse> {
  if (!request.prompt) {
    throw new Error('Prompt is required')
  }

  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request)
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(errorData.error || `API request failed: ${response.status}`)
    }

    const data: ImageGenerationResponse = await response.json()
    return data
  } catch (error) {
    console.error('Error calling image generation API:', error)
    throw error
  }
}

export function convertDataUrlToFile(dataUrl: string, filename: string): File {
  const arr = dataUrl.split(',')
  const mime = arr[0].match(/:(.*?);/)?.[1]
  const bstr = atob(arr[1])
  let n = bstr.length
  const u8arr = new Uint8Array(n)

  while(n--){
    u8arr[n] = bstr.charCodeAt(n)
  }

  return new File([u8arr], filename, {type: mime})
}