import { Button } from "@/components/ui/button"
import { Check, X } from "lucide-react"

export function NoFrictionPitchSection() {
  return (
    <section className="w-full bg-gray-50 py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* 3 Red X Bullets */}
        <div className="space-y-6 mb-12">
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] font-medium leading-relaxed">
              {/* INSERT: What You DON'T Need 1 - Full copy from original doc */}
              Pay me $25,000+ for coaching...
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] font-medium leading-relaxed">
              {/* INSERT: What You DON'T Need 2 - Full copy from original doc */}
              Figure out how to do this yourself...
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] font-medium leading-relaxed">
              {/* INSERT: What You DON'T Need 3 - Full copy from original doc */}
              Or even read the reports...
            </p>
          </div>
        </div>

        {/* Bold Promise */}
        <p className="text-2xl md:text-3xl text-[#2B2D42] text-center font-bold mb-16 leading-relaxed text-balance">
          {/* INSERT: Bold Promise - Full copy from original doc */}
          You can install over 29 years of the most powerful information ever created for businesses with the click of a
          button...
        </p>

        {/* Transition Copy */}
        <p className="text-xl md:text-2xl text-[#2B2D42] text-center mb-8 leading-relaxed">
          {/* INSERT: Transition Copy - Full copy from original doc */}
          So for all the entrepreneurs out there struggling to take things to the next level...
        </p>

        <p className="text-xl md:text-2xl text-[#2B2D42] text-center mb-8 leading-relaxed">
          {/* INSERT: Transition Copy - Full copy from original doc */}
          ...whether that's $10,000 per month in revenue...
        </p>

        <p className="text-xl md:text-2xl text-[#2B2D42] text-center mb-12 leading-relaxed">
          {/* INSERT: Transition Copy - Full copy from original doc */}
          ...or $10,000,000 per month....
        </p>

        <p className="text-2xl font-bold text-[#2B2D42] text-center mb-8">
          {/* INSERT: Transition Copy - Full copy from original doc */}
          These 12 AI tools will help you:
        </p>

        {/* Outcome Bullets */}
        <div className="space-y-5 mb-16">
          {[
            "Build the business of your dreams",
            "Find out what makes you unique",
            "Uncover the hidden patterns holding you back",
            "Pinpoint what you're doing wrong on a daily basis",
            "Create mass-demand for your offer",
            "Sell while you sleep",
            "Eliminate stress-inducing clutter",
            "Rewrite your brand DNA",
            "Turn ideas into action",
            "Triple your output without adding hours",
            "Remove blocks before they stall your growth",
            "Make execution effortless",
          ].map((outcome, index) => (
            <div key={index} className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-7 h-7 bg-[#2A9D8F] rounded-full flex items-center justify-center mt-0.5">
                <Check className="w-4 h-4 text-white" />
              </div>
              <p className="text-lg md:text-xl text-[#2B2D42] leading-relaxed">
                {/* INSERT: Outcome Bullets - Full copy from original doc */}
                {outcome}
              </p>
            </div>
          ))}
        </div>

        <p className="text-xl md:text-2xl text-[#2B2D42] text-center font-bold mb-12 leading-relaxed">
          {/* INSERT: Closing Copy - Full copy from original doc */}
          And you can do it all in the next 7-30 days... if you start now...
        </p>

        {/* CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-[#4169E1] hover:bg-[#3557c7] text-white text-lg md:text-xl px-12 py-7 rounded-lg font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            {/* INSERT: CTA Text - Full copy from original doc */}
            Get Started - Only $27 To Get Access
          </Button>

          {/* Trust Indicators */}
          <p className="text-sm text-[#666] mt-4 font-medium">
            {/* INSERT: Trust Indicators - Full copy from original doc */}
            No Complex Setup | No Auto-Billing | Backed By A 60-Day Guarantee Based on Hundreds of Private Success
            Stories
          </p>
        </div>
      </div>
    </section>
  )
}
