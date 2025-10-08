import { NextRequest, NextResponse } from 'next/server'

interface GenerateRequest {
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

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequest = await request.json()
    const { prompt, image, size, sequential_image_generation, stream, response_format, watermark } = body

    if (!prompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }

    const apiKey = process.env.VOLCENGINE_API_KEY

    if (!apiKey) {
      console.error('VOLCENGINE_API_KEY is not configured in environment variables')
      return NextResponse.json(
        { error: 'Server configuration error' },
        { status: 500 }
      )
    }

    // Handle the image parameter
    let imageUrl: string | undefined
    if (image) {
      // For the Doubao API, we can use base64 data URLs directly
      // The API accepts base64 image data in the format: data:image/jpeg;base64,/9j/4AAQ...
      imageUrl = image.startsWith('data:') ? image : undefined

      // If the image is not a data URL, we'll skip image processing for now
      // In a production environment, you would upload the image to a storage service first
      if (!imageUrl) {
        console.warn('Image provided but not in data URL format, proceeding with text-to-image only')
      }
    }

    const requestBody = {
      model: "doubao-seedream-4-0-250828",
      prompt: prompt.trim(),
      image: imageUrl,
      size: size || "2K",
      sequential_image_generation: sequential_image_generation || "disabled",
      stream: stream || false,
      response_format: response_format || "url",
      watermark: watermark !== undefined ? watermark : true
    }

    console.log('Making API request to VolcEngine...', {
      model: requestBody.model,
      hasImage: !!imageUrl,
      isBase64Image: imageUrl?.startsWith('data:'),
      promptLength: prompt.length
    })

    const response = await fetch('https://ark.cn-beijing.volces.com/api/v3/images/generations', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(requestBody)
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      console.error('VolcEngine API error:', { status: response.status, errorData })

      return NextResponse.json(
        {
          error: `API request failed: ${response.status}`,
          details: errorData.error?.message || response.statusText
        },
        { status: response.status }
      )
    }

    const data: ImageGenerationResponse = await response.json()
    console.log('API response received:', {
      created: data.created,
      imageCount: data.data?.length || 0
    })

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error in generate API route:', error)
    return NextResponse.json(
      {
        error: 'Internal server error',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}