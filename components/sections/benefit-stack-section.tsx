import { Check } from "lucide-react"

export function BenefitStackSection() {
  return (
    <section className="w-full bg-gray-50 py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* Headline */}
        <h2 className="text-3xl md:text-5xl font-black text-[#1a1a1a] text-center mb-8 leading-tight text-balance">
          {/* INSERT: Headline - Full copy from original doc */}
          Here's How To Stack Wins So You Can...
        </h2>

        <h3 className="text-3xl md:text-5xl font-black text-[#E63946] text-center mb-12 leading-tight text-balance">
          {/* INSERT: Subheadline - Full copy from original doc */}
          Make More Money, Grow Your Business, And Work Less Hours
        </h3>

        {/* Opening Copy */}
        <p className="text-xl md:text-2xl text-[#2B2D42] text-center mb-12 leading-relaxed">
          {/* INSERT: Opening Copy - Full copy from original doc */}
          With the Zenith OS, your success becomes frictionless.
        </p>

        {/* Testimonial Callout Box */}
        <div className="bg-[#f5f5f5] border-l-4 border-[#4169E1] rounded-lg p-8 mb-16">
          <p className="text-lg md:text-xl text-[#2B2D42] italic leading-relaxed">
            {/* INSERT: Testimonial - Full copy from original doc */}
            "I created a system that works with me, not against me. It's like having an AI-powered mirror reflecting
            exactly where my environment was fighting against my nature—and showing me how to redesign it. I
            accomplished more in 30 days than the 6 months prior."
          </p>
          <p className="text-[#666] font-bold mt-4">— David</p>
        </div>

        <p className="text-xl md:text-2xl text-[#2B2D42] text-center mb-12 leading-relaxed font-bold">
          {/* INSERT: Transition Copy - Full copy from original doc */}
          This is what happens when you remove hidden obstacles.
        </p>

        {/* Section Title */}
        <h4 className="text-3xl md:text-4xl font-black text-[#1a1a1a] text-center mb-12 leading-tight">
          {/* INSERT: Section Title - Full copy from original doc */}
          The Zenith OS
        </h4>

        <p className="text-lg md:text-xl text-[#2B2D42] text-center mb-12 leading-relaxed">
          {/* INSERT: Description - Full copy from original doc */}
          Not only do we eliminate obstacles, but we build around your natural strengths, all using the power of AI to
          make execution, success, and momentum automatic.
        </p>

        {/* Benefit Statements with Checkmarks */}
        <div className="space-y-5 mb-16">
          {[
            "You flow into progress instead of forcing it",
            "Obstacles dissolve before they even appear",
            "Your vision translates into reality naturally",
            "No more whiteboard paralysis—you move with clarity",
            "Team dynamics transform into frictionless collaboration",
            "No more chasing shiny objects or panic buying courses",
            "Pricing, hiring, launching—all decisions become easier",
            'You finally close the gap between "knowing" and "doing"',
            "Funnels built, launches shipped, recurring tasks automated",
            'You no longer feel like someone who "struggles with achievement"',
            "You become someone who creates results with ease & sleeps peacefully",
            "Your business finally reflects your true capabilities—not your environmental mismatch",
          ].map((benefit, index) => (
            <div key={index} className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-7 h-7 bg-[#2A9D8F] rounded-full flex items-center justify-center mt-0.5">
                <Check className="w-4 h-4 text-white" />
              </div>
              <p className="text-lg md:text-xl text-[#2B2D42] leading-relaxed">
                {/* INSERT: Benefit Statements - Full copy from original doc */}
                {benefit}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
