import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

export function ProblemAgitationSection() {
  return (
    <section className="w-full bg-gray-50 py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* Red Headline */}
        <h2 className="text-3xl md:text-5xl font-black text-[#E63946] text-center mb-8 leading-tight">
          After Generating $15B In Sales For Clients...
        </h2>

        {/* Opening Hook */}
        <p className="text-xl md:text-2xl text-[#2B2D42] text-center mb-12 leading-relaxed">
          I quickly realized the number one thing that stands in between you and success are the obstacles you don't
          see...
        </p>

        {/* Pain Point Bullets */}
        <div className="space-y-6 mb-12">
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] leading-relaxed">
              An invoice comes in you didn't know about and you don't have the cash to pay it, so work stops...
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] leading-relaxed">
              You're sitting on a 90% done offer, but won't launch it because you're worried it won't convert...
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] leading-relaxed">
              You've never worked with a team of A-Players so you have no idea what they look like, where to find them,
              or how to retain them...
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] leading-relaxed">
              You have a pattern that's reinforcing your failures and stopping your momentum...
            </p>
          </div>
        </div>

        {/* Pull Quote */}
        <p className="text-2xl md:text-3xl text-[#2B2D42] text-center italic mb-8 font-medium">And the hardest part?</p>

        <p className="text-2xl md:text-3xl text-[#2B2D42] text-center font-bold mb-16">
          You don't even know these obstacles exist.
        </p>

        {/* Challenge Headline */}
        <h3 className="text-3xl md:text-5xl font-black text-[#1a1a1a] text-center mb-8 leading-tight">
          If You Can't See Them, How Can You Fix Them?
        </h3>

        {/* Additional Copy */}
        <div className="space-y-6 mb-12 text-lg md:text-xl text-[#2B2D42] leading-relaxed">
          <p>You've never been taught this...</p>
          <p>You definitely haven't read about it...</p>
          <p>And chances are you rarely think about it.</p>
          <p className="font-bold">
            But... once you find these obstacles and eliminate them, roadblocks fall like dominoes and success is
            effortless.
          </p>
          <p className="font-bold">So, ask yourself...</p>
          <p className="text-2xl font-bold text-center">"What's the biggest problem that I'm facing today?"</p>
        </div>

        {/* More Pain Points */}
        <div className="space-y-6 mb-12">
          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] leading-relaxed">
              Is it that you procrastinate or that you're so overwhelmed with how much is on your plate you don't know
              what to do...
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] leading-relaxed">
              Is your team dropping the ball because they aren't the right fit? Or maybe you haven't delegated
              correctly...
            </p>
          </div>

          <div className="flex gap-4 items-start">
            <div className="flex-shrink-0 w-8 h-8 bg-[#E63946] rounded-full flex items-center justify-center mt-1">
              <X className="w-5 h-5 text-white" />
            </div>
            <p className="text-lg md:text-xl text-[#2B2D42] leading-relaxed">
              Is cash flow keeping you stuck or are you not allocating resources effectively?
            </p>
          </div>
        </div>

        {/* Closing Copy */}
        <div className="space-y-6 mb-12 text-lg md:text-xl text-[#2B2D42] leading-relaxed">
          <p>
            These obstacles look different for everyone, which is why traditional coaches and courses can't solve them.
          </p>
          <p className="font-bold">
            But they leave you stuck below your potential, when the only thing you really need to do is surgically
            remove them and you'll 10x your growth seemingly overnight.
          </p>
          <p className="font-bold">I call this...</p>
        </div>

        {/* Secondary CTA */}
        <div className="text-center">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-white text-lg md:text-xl px-12 py-7 rounded-lg font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105"
          >
            Get Started Now - Only $27
          </Button>
        </div>
      </div>
    </section>
  )
}
