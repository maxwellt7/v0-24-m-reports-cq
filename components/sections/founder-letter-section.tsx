import { Check } from "lucide-react"

export function FounderLetterSection() {
  return (
    <section className="w-full bg-white py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* Visual Header */}
        <div className="text-center mb-12">
          <div className="w-32 h-32 bg-[#1a1a1a] rounded-full mx-auto mb-6 flex items-center justify-center">
            <span className="text-white text-4xl font-bold">RS</span>
          </div>
          <p className="text-sm uppercase tracking-wider text-[#666] mb-2">From The Desk Of</p>
          <h2 className="text-3xl md:text-4xl font-black text-[#1a1a1a]">RICH SCHEFREN</h2>
        </div>

        {/* Location/Date Stamp */}
        <div className="text-center mb-8 space-y-1">
          <p className="text-[#666] font-medium">Delray Beach, FL</p>
          <p className="text-[#666] italic">Sunlight, coffee, and clarity.</p>
          <p className="text-[#666] font-medium">Thu, July 15, 2025</p>
        </div>

        {/* Subject Line */}
        <p className="text-xl font-bold text-[#2B2D42] mb-12">
          {/* INSERT: Subject Line - Full copy from original doc */}
          Re: Eliminating Your Hidden Obstacle
        </p>

        {/* Letter Content */}
        <div className="space-y-6 text-lg md:text-xl text-[#2B2D42] leading-relaxed mb-12">
          <p className="text-2xl font-bold">Dear Entrepreneur,</p>

          <p>
            {/* INSERT: Letter Paragraphs - Full copy from original doc */}
            I've helped thousands of business owners scale, I've generated $15B in online sales, wrote
            multi-million-dollar campaigns... and am behind some of the greatest online businesses you know today.
          </p>
        </div>

        {/* Credibility Section */}
        <div className="bg-white rounded-lg p-8 mb-12 shadow-lg">
          <h3 className="text-2xl font-black text-[#1a1a1a] mb-6 text-center">I created the:</h3>

          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-7 h-7 bg-[#2A9D8F] rounded-full flex items-center justify-center mt-0.5">
                <Check className="w-4 h-4 text-white" />
              </div>
              <p className="text-lg font-medium text-[#2B2D42]">
                {/* INSERT: Innovation 1 - Full copy from original doc */}
                First automated webinar
              </p>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-7 h-7 bg-[#2A9D8F] rounded-full flex items-center justify-center mt-0.5">
                <Check className="w-4 h-4 text-white" />
              </div>
              <p className="text-lg font-medium text-[#2B2D42]">
                {/* INSERT: Innovation 2 - Full copy from original doc */}
                First viral lead magnet
              </p>
            </div>

            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-7 h-7 bg-[#2A9D8F] rounded-full flex items-center justify-center mt-0.5">
                <Check className="w-4 h-4 text-white" />
              </div>
              <p className="text-lg font-medium text-[#2B2D42]">
                {/* INSERT: Innovation 3 - Full copy from original doc */}
                First online business coaching program
              </p>
            </div>
          </div>

          <p className="text-xl font-bold text-center mt-8 text-[#2B2D42]">
            {/* INSERT: Transition Copy - Full copy from original doc */}
            And nothing compares to what I'm about to show you.
          </p>
        </div>

        {/* Continued Letter */}
        <div className="space-y-6 text-lg md:text-xl text-[#2B2D42] leading-relaxed mb-12">
          <p>
            {/* INSERT: Continued Letter - Full copy from original doc */}
            But I want you to know, all of this shifted for me about 8 years ago when I wrote a series of 12 reports
            that generated over $1,000,000 per month each.
          </p>
        </div>

        {/* Visual Proof - Report Stack */}
        <div className="bg-gradient-to-br from-[#4169E1] to-[#2A9D8F] rounded-lg p-8 mb-12 text-center shadow-2xl">
          <p className="text-white text-2xl font-bold mb-4">12 Legendary Reports</p>
          <p className="text-white/90 text-lg">$15B+ in Total Sales Generated</p>
        </div>

        {/* More Letter Content */}
        <div className="space-y-6 text-lg md:text-xl text-[#2B2D42] leading-relaxed">
          <p>
            {/* INSERT: More Letter Content - Full copy from original doc */}
            Today, I've put all of those reports together with the most powerful AI tools, custom LLMs, and 8+ page
            prompts...
          </p>

          <p className="font-bold">And now you don't have to:</p>
        </div>
      </div>
    </section>
  )
}
