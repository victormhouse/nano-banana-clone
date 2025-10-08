import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Users, ImageIcon, Zap, Layers, Globe2 } from "lucide-react"

const features = [
  {
    icon: Globe2,
    title: "Natural Language Editing",
    description:
      "Edit images using simple, natural language prompts. Nano-banana AI understands complex instructions like GPT for images.",
  },
  {
    icon: Users,
    title: "Character Consistency",
    description:
      "This model excels at preserving faces and identities across edits. Perfect for maintaining character consistency.",
  },
  {
    icon: ImageIcon,
    title: "Scene Preservation",
    description:
      "Maintain original backgrounds and scene elements while making targeted edits. Superior scene fidelity compared to Flux Kontext.",
  },
  {
    icon: Sparkles,
    title: "One-Shot Editing",
    description:
      "Perfect results in a single attempt. Nano-banana delivers one-shot image editing challenges effortlessly.",
  },
  {
    icon: Layers,
    title: "Multi-Image Context",
    description: "Activate multiple images simultaneously. Support for advanced multi-image editing workflows.",
  },
  {
    icon: Zap,
    title: "AI UGC Creation",
    description: "Create consistent AI influencers and UGC content. Perfect for social media and marketing campaigns.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20">
      <div className="container px-4">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            Core Features
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Why Choose Nano Banana?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Nano-banana is the most advanced AI image editor on LMArena. Revolutionize your photo editing with natural
            language understanding.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow border-2 hover:border-primary/20">
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
