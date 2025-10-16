import { Check } from "lucide-react"

export function HowItWorksSection() {
  return (
    <section className="w-full bg-gray-50 py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        {/* Headline */}
        <h2 className="text-4xl md:text-6xl font-black text-[#1a1a1a] text-center mb-8 leading-tight">
          HOW DOES ZENITH OS WORK?
        </h2>

        {/* Subheadline */}
        <p className="text-2xl md:text-3xl text-[#2B2D42] text-center font-bold mb-12 leading-relaxed text-balance">
          Install the complete system that helped more entrepreneurs successfully scale their business than any other
          program before.
        </p>

        {/* Opening Context */}
        <div className="space-y-6 text-lg md:text-xl text-[#2B2D42] leading-relaxed mb-16">
          <p>See, you're not broken.</p>
          <p>You've been trying to grow a business in the most volatile times ever.</p>
          <p className="font-bold">Zenith OS flips that.</p>
          <p>Not by giving you a diluted set of tools that leaves you confused...</p>
          <p>Not by burdening you with more information you don't have time to digest...</p>
          <p>Not by forcing you to pay thousands of dollars for a coach to give you generic advice.</p>
          <p className="font-bold">This is a custom-built engine responsible for generating $15B in online sales...</p>
          <p>It removes resistance...</p>
          <p>Answers 99% of your business questions...</p>
          <p>And gives you a proven roadmap to growth.</p>
          <p className="font-bold">So you can finally find the momentum you've been looking for...</p>
          <p className="text-center text-2xl font-black">All in 3 simple and radically effective steps:</p>
        </div>

        {/* 3 Step Cards */}
        <div className="space-y-12">
          {/* Step 01 */}
          <div className="bg-[#fafafa] border-l-8 border-[#4169E1] rounded-lg p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-[#4169E1] text-white font-black text-3xl w-16 h-16 rounded-full flex items-center justify-center">
                01
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-[#1a1a1a]">
                Install Your Personal Success Blueprint
              </h3>
            </div>

            <p className="text-lg md:text-xl text-[#2B2D42] mb-6 leading-relaxed font-medium">
              First you unlock your Core Concept & Business Blueprint designed to unlock your success.
            </p>

            <p className="text-lg md:text-xl text-[#2B2D42] mb-6 leading-relaxed">
              You'll uncover exactly how you're wired to succeed and where friction's been silently robbing your
              performance.
            </p>

            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <Check className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-1" />
                <p className="text-lg text-[#2B2D42] leading-relaxed">
                  You'll discover the exact behavior loops sabotaging your execution
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-1" />
                <p className="text-lg text-[#2B2D42] leading-relaxed">
                  You'll get a personalized Success Map engineered for your mind
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-1" />
                <p className="text-lg text-[#2B2D42] leading-relaxed">
                  And you'll finally understand why other systems failed: they were never built for how you naturally
                  operate
                </p>
              </div>
            </div>

            <p className="text-lg md:text-xl text-[#2B2D42] mt-6 leading-relaxed italic">
              It's like plugging into a 24/7 business co-pilot that knows you better than you know yourself and clears
              the runway so you can take off.
            </p>
          </div>

          {/* Step 02 */}
          <div className="bg-[#fafafa] border-l-8 border-[#2A9D8F] rounded-lg p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-[#2A9D8F] text-white font-black text-3xl w-16 h-16 rounded-full flex items-center justify-center">
                02
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-[#1a1a1a]">
                Identify Your Hidden Obstacles & Eliminate Them
              </h3>
            </div>

            <p className="text-lg md:text-xl text-[#2B2D42] mb-6 leading-relaxed font-medium">
              Most people try to add more potential to a broken system. High performers remove the obstacles that stop
              them from achieving their maximum potential.
            </p>

            <p className="text-lg md:text-xl text-[#2B2D42] mb-6 leading-relaxed">
              We use the full power of AI to identify and eliminate your invisible obstacles before they stall your
              progress again.
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex gap-3 items-start">
                <Check className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-1" />
                <p className="text-lg text-[#2B2D42] leading-relaxed">
                  You'll use tools like the Mirror Method to uncover unconscious success blockers
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-1" />
                <p className="text-lg text-[#2B2D42] leading-relaxed">
                  You'll design a business that aligns with your energy, not fight it
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-1" />
                <p className="text-lg text-[#2B2D42] leading-relaxed">
                  You'll stop trying to figure things out yourself and start building effortless momentum.
                </p>
              </div>
            </div>

            <div className="space-y-2 text-lg md:text-xl text-[#2B2D42] font-bold">
              <p>Burnout disappears.</p>
              <p>Overwhelm vanishes.</p>
              <p>And momentum becomes your default state.</p>
            </div>
          </div>

          {/* Step 03 */}
          <div className="bg-[#fafafa] border-l-8 border-[#E63946] rounded-lg p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-[#E63946] text-white font-black text-3xl w-16 h-16 rounded-full flex items-center justify-center">
                03
              </span>
              <h3 className="text-2xl md:text-3xl font-black text-[#1a1a1a]">Position Yourself For Rapid Growth</h3>
            </div>

            <p className="text-lg md:text-xl text-[#2B2D42] mb-6 leading-relaxed">
              Just like Russell Brunson, Ryan Deiss, and Alex Jeffreys when they build their empires.
            </p>

            <p className="text-lg md:text-xl text-[#2B2D42] mb-6 leading-relaxed font-medium">
              Zenith OS pulls from $15B in results, 29 years of frameworks, and 12 custom AI agents trained on my
              experience and knowledge to create your personal success engine.
            </p>

            <div className="space-y-4 mb-6">
              <div className="flex gap-3 items-start">
                <Check className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-1" />
                <p className="text-lg text-[#2B2D42] leading-relaxed">
                  You get real-time guidance, implementation maps, and feedback loops that adjust as you grow
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-1" />
                <p className="text-lg text-[#2B2D42] leading-relaxed">
                  You'll shift from "struggling to stay find wins" to compounding momentum without trying harder
                </p>
              </div>
              <div className="flex gap-3 items-start">
                <Check className="w-6 h-6 text-[#2A9D8F] flex-shrink-0 mt-1" />
                <p className="text-lg text-[#2B2D42] leading-relaxed">
                  You'll activate custom GPTs that do the heavy lifting, thinking, prompting, optimizing, and executing
                  alongside you
                </p>
              </div>
            </div>

            <p className="text-lg md:text-xl text-[#2B2D42] mb-4 leading-relaxed font-bold">And suddenly...</p>

            <div className="space-y-2 text-lg md:text-xl text-[#2B2D42] font-bold">
              <p>Your business feels lighter.</p>
              <p>Your calendar feels doable.</p>
              <p>And success feels inevitable.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
