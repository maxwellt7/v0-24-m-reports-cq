import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQSection() {
  const faqs = [
    {
      question: "What makes the ZenithMind Blueprint different from other success systems I've tried?",
      answer:
        "Most success systems are one-size-fits-all approaches that fight against your natural tendencies. The ZenithMind Blueprint is different because it uses AI to identify your unique Execution DNA and hidden obstacles, then creates a personalized environment where those obstacles simply don't exist. Instead of trying to change who you are, it works with your natural wiring.",
    },
    {
      question: "What if I've failed with coaching or productivity systems before?",
      answer:
        "That's exactly why we created Zenith OS. Traditional systems fail because they don't address your unique obstacles and operating patterns. Our AI-powered approach identifies what's specifically holding YOU back and removes those barriers, rather than giving you generic advice that doesn't fit your situation.",
    },
    {
      question: "Can I really overcome years of struggle and self-sabotage?",
      answer:
        "Yes. The key is understanding that you're not broken—you've been operating with invisible obstacles. Once we identify and remove these specific blockers using our AI system, momentum builds naturally. Many of our users report breakthrough results within 30 days because they're finally working with their nature, not against it.",
    },
    {
      question: "Do I need to be tech-savvy to use this?",
      answer:
        "Not at all. Zenith OS is designed for entrepreneurs, not tech experts. Our 7-Minute Install System gets you up and running immediately. The AI does the heavy lifting—you just answer questions and follow the personalized guidance. If you can use ChatGPT, you can use Zenith OS.",
    },
    {
      question: "How quickly will I see results?",
      answer:
        "Most users report noticeable shifts within the first 7-30 days. Some experience breakthrough clarity in the first session. The system is designed to create immediate wins while building long-term momentum. Our 60-day guarantee ensures you have plenty of time to experience the transformation.",
    },
    {
      question: "What if I don't have time to add one more thing to my schedule?",
      answer:
        "That's the beauty of Zenith OS—it doesn't add to your workload, it removes friction from what you're already doing. By identifying and eliminating your hidden obstacles, you'll actually free up time and mental energy. Most users find they accomplish more in less time because they're finally working efficiently.",
    },
    {
      question: "What's the catch? Why is this different from other AI tools?",
      answer:
        "There's no catch. Most AI tools are generic—they give everyone the same advice. Zenith OS is built on 29 years of business expertise from Rich Schefren, who's generated $15B in sales. It's trained on frameworks that have actually worked at scale, and it personalizes everything to YOUR specific situation, obstacles, and goals. It's like having a $25,000/year business coach available 24/7 for a one-time payment of $27.",
    },
  ]

  return (
    <section className="w-full bg-gray-50 py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* Headline */}
        <h2 className="text-4xl md:text-5xl font-black text-[#1a1a1a] text-center mb-16 leading-tight">
          {/* INSERT: Headline - Full copy from original doc */}
          FREQUENTLY ASKED QUESTIONS
        </h2>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-[#fafafa] border-2 border-[#e5e5e5] rounded-lg px-6 data-[state=open]:border-[#4169E1]"
            >
              <AccordionTrigger className="text-left text-lg md:text-xl font-bold text-[#1a1a1a] hover:text-[#4169E1] py-6">
                {/* INSERT: FAQ Questions - Full copy from original doc */}
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base md:text-lg text-[#2B2D42] leading-relaxed pb-6">
                {/* INSERT: FAQ Answers - Full copy from original doc */}
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
