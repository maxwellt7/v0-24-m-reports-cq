import { Shield } from "lucide-react"

export function GuaranteeSection() {
  return (
    <section className="w-full bg-white py-20 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        {/* Badge/Seal */}
        <div className="flex justify-center mb-8">
          <div className="bg-[#2A9D8F] text-white rounded-full w-32 h-32 flex items-center justify-center shadow-2xl">
            <div className="text-center">
              <Shield className="w-12 h-12 mx-auto mb-1" />
              <p className="text-xs font-black">60-DAY</p>
              <p className="text-xs font-black">GUARANTEE</p>
            </div>
          </div>
        </div>

        {/* Headline */}
        <h2 className="text-3xl md:text-4xl font-black text-[#1a1a1a] text-center mb-8 leading-tight text-balance">
          {/* INSERT: Headline - Full copy from original doc */}
          Try The Complete System Risk-Free: See 30% Better Results In 60 Days Or Get Every Penny Back
        </h2>

        {/* Guarantee Copy */}
        <p className="text-lg md:text-xl text-[#2B2D42] text-center leading-relaxed mb-8">
          {/* INSERT: Guarantee Copy - Full copy from original doc */}
          If you use this system and don't experience a major shift in your achievement within 60 days, simply email us
          at <span className="font-bold text-[#4169E1]">mail@strategicprofits.com</span> and we'll refund every penny —
          you keep the system and all the bonuses. No questions asked.
        </p>

        {/* Visual Badge */}
        <div className="bg-white border-4 border-[#2A9D8F] rounded-lg p-8 text-center shadow-xl">
          <p className="text-4xl font-black text-[#2A9D8F] mb-2">60-DAY</p>
          <p className="text-2xl font-black text-[#1a1a1a]">MONEY BACK</p>
          <p className="text-[#666] mt-4">100% Risk-Free Guarantee</p>
        </div>
      </div>
    </section>
  )
}
