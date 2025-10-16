import { Lock, Check } from "lucide-react"

export function FinalCTASection() {
  return (
    <section className="w-full bg-gradient-to-br from-[#1a1a1a] to-[#2B2D42] py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-black text-white text-center mb-12 leading-tight">
          HERE'S EVERYTHING YOU'RE GETTING TODAY
        </h2>

        {/* Offer Stack Recap */}
        <div className="bg-white rounded-lg p-8 md:p-12 mb-12 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-xl font-black text-[#1a1a1a] mb-4">12 Custom GPT Tools:</h3>
              <ul className="space-y-2 text-[#2B2D42]">
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Your Core Concept GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>A Dent In The Universe GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>The Hidden Obstacles GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Evergreen Event-Driven Marketing GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Your Business Blueprint GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Cracking The Sales Code GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Drive Marketing GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Beyond Traffic GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Action Hero Handbook GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>RealityCheck GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Your Business Behavior Blueprint GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>The Marketing Revolution GPT</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-black text-[#1a1a1a] mb-4">Plus Bonuses:</h3>
              <ul className="space-y-2 text-[#2B2D42]">
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>The Zenith OS GPT</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>7-Minute Install System</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Overcoming Imposter Syndrome</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Simplify Your Life</span>
                </li>
                <li className="flex gap-2 items-start">
                  <Check className="w-5 h-5 text-[#2A9D8F] flex-shrink-0 mt-0.5" />
                  <span>Low-Hanging Fruit Sales Training</span>
                </li>
              </ul>

              <div className="mt-8 pt-6 border-t-2 border-[#e5e5e5]">
                <p className="text-2xl font-black text-[#1a1a1a] mb-2">
                  Total Value: <span className="line-through text-[#666]">$5,153</span>
                </p>
                <p className="text-4xl font-black text-primary">Your Price: $27</p>
              </div>
            </div>
          </div>
        </div>

        {/* Large CTA */}
        <div className="text-center">
          <a
            href="https://www.stealourwinners.io/checkout-6294-4125"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-white text-xl md:text-2xl px-16 py-8 rounded-lg font-black shadow-2xl hover:shadow-3xl transition-all hover:scale-105 cursor-pointer"
          >
            GET STARTED NOW - ONLY $27
          </a>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-2 mt-6 text-sm text-white">
            <Lock className="w-4 h-4" />
            <span className="font-medium">60-Day Money Back Guarantee</span>
          </div>
        </div>
      </div>
    </section>
  )
}
