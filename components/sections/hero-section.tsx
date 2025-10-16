import { Lock } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative w-full bg-white">
      {/* Social Proof Banner */}
      <div className="w-full bg-[#1a1a1a] py-3 text-center">
        <p className="text-sm text-white/90 font-medium">
          {/* INSERT: Social Proof Banner - Full copy from original doc */}
          Rich Schefren's 12 Infamous Reports That Generated $15B...
        </p>
      </div>

      {/* Hero Content */}
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        {/* Power Headline */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-[#1a1a1a] text-center leading-tight mb-6 text-balance">
          {/* INSERT: Power Headline - Full copy from original doc */}
          Rich Schefren's 12 Infamous 12 Reports That Generated $15B Are Now Your Personal AI Mentor Council
        </h1>

        {/* Subheadline */}
        <p className="text-xl md:text-2xl text-[#4a4a4a] text-center font-medium mb-12 leading-relaxed text-balance">
          {/* INSERT: Subheadline - Full copy from original doc */}
          Get Personal Business Guidance From The Man Who Created The Strategic Profits Empire - Now Available 24/7 &
          Personalized To Your Business Through AI.
        </p>

        {/* Video Embed Section */}
        <div className="relative w-full aspect-video bg-[#f5f5f5] rounded-lg shadow-2xl mb-8 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg hover:scale-110 transition-transform cursor-pointer">
                <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-1"></div>
              </div>
              <p className="text-[#666] font-medium">Video Player</p>
            </div>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="text-center">
          <a
            href="https://www.stealourwinners.io/checkout-6294-4125"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-white text-lg md:text-xl px-12 py-7 rounded-lg font-bold shadow-xl hover:shadow-2xl transition-all hover:scale-105 cursor-pointer"
          >
            {/* INSERT: Primary CTA - Full copy from original doc */}
            Eliminate Your Hidden Obstacles - Just $27 Today
          </a>

          {/* Trust Indicator */}
          <div className="flex items-center justify-center gap-2 mt-4 text-sm text-[#666]">
            <Lock className="w-4 h-4" />
            <span className="font-medium">
              {/* INSERT: Trust Indicator - Full copy from original doc */}
              BACKED BY OUR 60-DAY 100% SUCCESS ARCHITECTURE GUARANTEE
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
