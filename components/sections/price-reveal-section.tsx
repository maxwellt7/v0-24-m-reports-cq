import { Lock } from "lucide-react"

export function PriceRevealSection() {
  return (
    <section className="w-full bg-gradient-to-br from-primary to-[#2A9D8F] py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* Value Stack Summary */}
        <div className="text-center mb-12">
          <p className="text-2xl md:text-3xl text-white/90 mb-2 line-through">
            {/* INSERT: Total Value - Full copy from original doc */}
            Total Value: $5,153
          </p>
          <p className="text-2xl md:text-3xl text-white/90 mb-8 line-through">
            {/* INSERT: Normal Price - Full copy from original doc */}
            Normal Price: $499
          </p>

          {/* Today's Price */}
          <div className="bg-white rounded-lg p-8 shadow-2xl mb-8">
            <p className="text-6xl md:text-8xl font-black text-[#E63946] mb-2">
              {/* INSERT: Today's Price - Full copy from original doc */}
              $27
            </p>
            <p className="text-xl md:text-2xl text-[#2B2D42] font-bold">Today's Price Only</p>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="text-center">
          <a
            href="https://www.stealourwinners.io/checkout-6294-4125"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-white text-xl md:text-2xl px-16 py-8 rounded-lg font-black shadow-2xl hover:shadow-3xl transition-all hover:scale-105 animate-pulse cursor-pointer"
          >
            {/* INSERT: CTA Text - Full copy from original doc */}
            GET STARTED - ONLY $27 TO GET ACCESS
          </a>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-sm text-white font-medium">
            <div className="flex items-center gap-2">
              <Lock className="w-4 h-4" />
              <span>No Complex Setup</span>
            </div>
            <span className="text-white/50">|</span>
            <span>No Auto-Billing</span>
            <span className="text-white/50">|</span>
            <span>Backed By A 60-Day Guarantee Based on Hundreds of Private Success Stories</span>
          </div>
        </div>
      </div>
    </section>
  )
}
