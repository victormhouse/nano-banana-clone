import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"

const faqs = [
  {
    question: "What makes Nano Banana different from other AI image editors?",
    answer:
      "Nano Banana uses advanced natural language processing to understand complex editing instructions. Our model excels at character consistency and scene preservation, surpassing competitors like Flux Kontext. We deliver one-shot editing results that other tools struggle to achieve.",
  },
  {
    question: "How does the image upload feature work?",
    answer:
      "Simply drag and drop your image or click the upload button. Nano Banana supports all common image formats (JPG, PNG, WebP) up to 10MB. You can upload reference images and target images for precise editing control.",
  },
  {
    question: "Can I edit multiple images at once?",
    answer:
      "Yes! Nano Banana supports batch processing and multi-image context. You can activate multiple images simultaneously for advanced editing workflows, perfect for creating consistent character sets or series.",
  },
  {
    question: "What kind of prompts work best?",
    answer:
      'Nano Banana understands natural language, so describe what you want in plain English. Be specific about details like lighting, style, and composition. For example: "Change the background to a sunset beach while keeping the person\'s face exactly the same."',
  },
  {
    question: "Is there an API available?",
    answer:
      "Yes, we offer a comprehensive API for developers. You can integrate Nano Banana's powerful image editing capabilities into your own applications. Check our API documentation for details on endpoints, authentication, and usage limits.",
  },
  {
    question: "What are the pricing plans?",
    answer:
      "We offer flexible pricing including a free tier for testing, a pro plan for individuals, and enterprise solutions for teams. All plans include access to our core features with varying usage limits and priority processing.",
  },
]

export function FAQ() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container px-4">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4 bg-primary/10 text-primary border-primary/20">
            FAQ
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-balance">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Everything you need to know about Nano Banana
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6 bg-card">
                <AccordionTrigger className="text-left hover:no-underline py-4">
                  <span className="font-semibold">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4 leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
