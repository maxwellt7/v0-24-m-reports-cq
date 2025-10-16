export function PotentialParadoxSection() {
  return (
    <section className="w-full bg-white py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        {/* Concept Headline */}
        <h2 className="text-4xl md:text-6xl font-black text-[#E63946] text-center mb-16 leading-tight tracking-tight">
          THE POTENTIAL PARADOX
        </h2>

        {/* Visual Diagram Placeholder */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Left Side - Problem */}
          <div className="bg-[#ffe5e5] border-4 border-[#E63946] rounded-lg p-8">
            <h3 className="text-2xl font-bold text-[#E63946] mb-4">Average People</h3>
            <div className="space-y-3 text-[#2B2D42]">
              <p className="font-medium">❌ Wasted Potential</p>
              <p className="font-medium">❌ Repeated Failure Loop</p>
              <p className="font-medium">❌ Adding More Without Maximizing</p>
            </div>
          </div>

          {/* Right Side - Solution */}
          <div className="bg-[#e5f5f0] border-4 border-[#2A9D8F] rounded-lg p-8">
            <h3 className="text-2xl font-bold text-[#2A9D8F] mb-4">Elite Entrepreneurs</h3>
            <div className="space-y-3 text-[#2B2D42]">
              <p className="font-medium">✅ Maximized Potential</p>
              <p className="font-medium">✅ Momentum Building</p>
              <p className="font-medium">✅ Removing Obstacles First</p>
            </div>
          </div>
        </div>

        {/* Explanation Text */}
        <div className="space-y-6 text-lg md:text-xl text-[#2B2D42] leading-relaxed">
          <p>Courses, coaching, AI, SaaS, tools, productivity journals, etc. are great resources...</p>
          <p>...but they have one major issue...</p>
          <p className="font-bold">
            They increase the amount of potential they have before they maximize their current potential.
          </p>
          <p>Why?</p>
          <p className="font-bold">It's easier to increase your potential, without realizing your full potential.</p>
          <p className="text-2xl font-black text-center my-8">
            But that's the difference between you and high performers who relentlessly win.
          </p>
        </div>

        {/* Key Insight Highlight */}
        <div className="bg-[#4169E1] text-white rounded-lg p-8 md:p-12 my-16 shadow-2xl">
          <p className="text-2xl md:text-3xl font-bold text-center leading-relaxed text-balance">
            You don't need more potential... you need to eliminate the one thing stopping you from maximizing all of
            your potential
          </p>
        </div>
      </div>
    </section>
  )
}
