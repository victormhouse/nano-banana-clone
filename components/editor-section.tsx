"use client"

import type React from "react"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Upload, ImageIcon, Wand2, Loader2 } from "lucide-react"
import { useState } from "react"
import { generateImage } from "@/lib/volcengine-api"
import { toast } from "@/components/ui/use-toast"

export function EditorSection() {
  const [prompt, setPrompt] = useState("")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [generatedImages, setGeneratedImages] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadedImage(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleGenerateImage = async () => {
    if (!prompt.trim()) {
      toast({
        title: "Error",
        description: "Please enter a prompt before generating.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)
    try {
      const response = await generateImage({
        prompt: prompt.trim(),
        image: uploadedImage || undefined,
        size: "2K",
        sequential_image_generation: "disabled",
        stream: false,
        response_format: "url",
        watermark: true
      })

      if (response.data && response.data.length > 0) {
        const newImages = response.data.map(item => item.url).filter(Boolean)
        setGeneratedImages(prev => [...prev, ...newImages])
        toast({
          title: "Success!",
          description: `Generated ${newImages.length} image(s) successfully.`,
        })
      } else {
        toast({
          title: "No images generated",
          description: "The API didn't return any images. Please try again.",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error('Error generating image:', error)
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate image. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="editor" className="py-20 bg-secondary/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Get Started
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Try The AI Editor</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Experience the power of nano-banana's natural language image editing. Transform any photo with simple text
            commands.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {/* Prompt Engine */}
          <Card className="p-6 border-2 border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                <Wand2 className="h-4 w-4 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Prompt Engine</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Transform your image with AI-powered editing</p>

            <div className="space-y-4">
              <div>
                <label className="block mb-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start gap-2 h-auto py-3 bg-transparent"
                    onClick={() => document.getElementById("image-upload")?.click()}
                  >
                    <Upload className="h-4 w-4" />
                    <span className="text-sm">Image to Edit</span>
                  </Button>
                  <input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </label>
              </div>

              <div>
                <label className="block mb-2">
                  <Button variant="outline" className="w-full justify-start gap-2 h-auto py-3 bg-transparent">
                    <ImageIcon className="h-4 w-4" />
                    <span className="text-sm">Text to Image</span>
                  </Button>
                </label>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Batch Processing</span>
                  <Badge variant="secondary" className="text-xs bg-primary/10 text-primary">
                    NEW
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mb-2">
                  Enable batch mode to process multiple images at once
                </p>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Reference Image</label>
                <div
                  className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                  onClick={() => document.getElementById("image-upload")?.click()}
                >
                  {uploadedImage ? (
                    <div className="space-y-2">
                      <img
                        src={uploadedImage}
                        alt="Uploaded reference"
                        className="w-full h-32 object-cover rounded-md mx-auto"
                      />
                      <p className="text-xs text-muted-foreground">Click to change image</p>
                    </div>
                  ) : (
                    <div>
                      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">Add Image</p>
                      <p className="text-xs text-muted-foreground">Max 10MB</p>
                    </div>
                  )}
                </div>
                <input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleImageUpload}
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Main Prompt</label>
                <Textarea
                  placeholder="A futuristic city powered by nano-technology, glowing blue lighting, ultra detailed..."
                  className="min-h-[100px] resize-none"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>

              <Button
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                onClick={handleGenerateImage}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="mr-2 h-4 w-4" />
                    Generate Now
                  </>
                )}
              </Button>
            </div>
          </Card>

          {/* Output Gallery */}
          <Card className="p-6 border-2 border-border">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-lg bg-accent flex items-center justify-center">
                <ImageIcon className="h-4 w-4 text-accent-foreground" />
              </div>
              <h3 className="font-semibold text-lg">Output Gallery</h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4">Your AI-generated images will appear here instantly</p>

            <div className="border-2 border-dashed border-border rounded-lg aspect-square flex items-center justify-center bg-muted/30">
              {generatedImages.length > 0 ? (
                <div className="w-full h-full relative">
                  <img
                    src={generatedImages[generatedImages.length - 1]}
                    alt="Generated result"
                    className="w-full h-full object-cover rounded-lg"
                  />
                  {generatedImages.length > 1 && (
                    <div className="absolute top-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                      {generatedImages.length} images
                    </div>
                  )}
                </div>
              ) : uploadedImage ? (
                <div className="w-full h-full relative">
                  <img
                    src={uploadedImage}
                    alt="Uploaded preview"
                    className="w-full h-full object-cover rounded-lg opacity-50"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <Wand2 className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm font-medium text-muted-foreground">Ready to generate</p>
                      <p className="text-xs text-muted-foreground mt-1">Enter a prompt and click Generate Now</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <ImageIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
                  <p className="text-sm font-medium text-muted-foreground">Ready for instant generation</p>
                  <p className="text-xs text-muted-foreground mt-1">Upload an image and enter your prompt to unleash the power</p>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
