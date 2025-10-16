import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export function SolutionIntroSection() {
  return (
    <section className="w-full bg-gray-50 py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* Section Headline */}
        <h2 className="text-3xl md:text-4xl font-bold text-[#2B2D42] text-center mb-8 leading-tight">
          {/* INSERT: Section Headline - Full copy from original doc */}
          How Do You Maximize Your Current Potential?
        </h2>

        {/* Big Reveal Headline */}
        <h3 className="text-4xl md:text-6xl font-black text-[#E63946] text-center mb-12 leading-tight">
          {/* INSERT: Big Reveal Headline - Full copy from original doc */}
          Welcome to Zenith OS
        </h3>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-[#2B2D42] text-center mb-12 leading-relaxed">
          {/* INSERT: Subheadline - Full copy from original doc */}
          The only system that leverages the power of AI to:
        </p>

        {/* 3 Checkmark Bullets */}
        <div className="space-y-6 mb-12">
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#2A9D8F] rounded-full flex items-center justify-center mt-1">
              <Check className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] font-medium leading-relaxed">
              {/* INSERT: Benefit 1 - Full copy from original doc */}
              Identify your hidden obstacles...
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#2A9D8F] rounded-full flex items-center justify-center mt-1">
              <Check className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] font-medium leading-relaxed">
              {/* INSERT: Benefit 2 - Full copy from original doc */}
              Eliminate anything standing in the way...
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#2A9D8F] rounded-full flex items-center justify-center mt-1">
              <Check className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] font-medium leading-relaxed">
              {/* INSERT: Benefit 3 - Full copy from original doc */}
              And make success automatic.
            </p>
          </div>
        </div>

        {/* Transformation Image Placeholder */}
        <div className="bg-gradient-to-r from-[#E63946] to-[#2A9D8F] rounded-lg p-1 mb-12">
          <div className="bg-white rounded-lg p-8 text-center">
            <p className="text-xl font-bold text-[#2B2D42]">Transformation Visualization</p>
            <p className="text-[#666] mt-2">Before → After Diagram</p>
          </div>
        </div>

        {/* Closing Copy */}
        <p className="text-xl md:text-2xl text-[#2B2D42] text-center mb-12 leading-relaxed">
          {/* INSERT: Closing Copy - Full copy from original doc */}
          Because once you address the root cause and remove it, dominoes start to fall and momentum builds
          automatically.
        </p>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-[#4169E1] hover:bg-[#3557c7] text-white text-lg md:text-xl px-12 py-7 rounded-lg font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            {/* INSERT: CTA Text - Full copy from original doc */}
            Build Momentum Today - Only $27 To Get Access
          </Button>

          {/* Trust Indicators */}
          <p className="text-sm text-[#666] mt-4 font-medium">
            {/* INSERT: Trust Indicators - Full copy from original doc */}
            No Complex Setup | No Auto-Billing | Results Backed By AI Based on Hundreds of Private Success Stories
          </p>
        </div>
      </div>
    </section>
  )
}
