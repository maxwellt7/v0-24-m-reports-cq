import { Check } from "lucide-react"

export function BonusStackSection() {
  const bonuses = [
    {
      name: "7-Minute Install System",
      benefit: "Install 29 years of the most potent business wisdom ever written without reading a word",
      bullets: [
        "Includes 12 GPTs, pre-loaded with proprietary 8-page prompts and battle-tested thinking.",
        'Instead of paying $25,000+ for private coaching, you click "access" and install the most valuable insights in your business.',
      ],
      value: "$129",
    },
    {
      name: "Overcoming Imposter Syndrome",
      benefit: "Eliminate the single biggest noise creator for any entrepreneur on the brink of success.",
      bullets: [
        "Access my private training given to a room of 250+ 7-figure entrepreneurs looking to take their life and business to the next level.",
        "Never feel like a fraud again, instead act in alignment with your future self automatically.",
      ],
      value: "$499",
    },
    {
      name: "Simplify Your Life",
      benefit: "Remove any clutter that slows down your progress and makes success seem impossible.",
      bullets: [
        "The number one reason most entrepreneurs never achieve success is because they complicate instead of simplify.",
        'This training shows you the roadmap to ruthless elimination of noise that blocks your "Success Signal."',
      ],
      value: "$579",
    },
    {
      name: 'How To Capture The Lionshare Of "Low-Hanging Fruit Sales" Thanks To AI',
      benefit: "AI is opening up Pandora's Box to easy sales & this puts you at the epicenter of them.",
      bullets: [
        "AI is creating a shift in your market that many are missing, but you'll be able to take advantage of.",
        "Now you'll be at the forefront of this shift and be able to grab more sales than you know what to do with.",
      ],
      value: "$299",
    },
  ]

  return (
    <section className="w-full bg-[#fafafa] py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        {/* Headline */}
        <h2 className="text-3xl md:text-4xl font-black text-[#1a1a1a] text-center mb-16 leading-tight text-balance">
          {/* INSERT: Headline - Full copy from original doc */}
          PLUS You Get 3 Powerful Private Trainings That Permanently Shift Your Identity For Lasting Transformation
        </h2>

        {/* Bonus Cards */}
        <div className="space-y-8">
          {bonuses.map((bonus, index) => (
            <div key={index} className="bg-white border-2 border-primary rounded-lg p-8 shadow-lg">
              <div className="flex items-start gap-3 mb-3">
                <span className="bg-primary text-white font-black px-3 py-1 rounded text-sm">BONUS</span>
                <h4 className="text-2xl font-black text-[#1a1a1a] flex-1">
                  {/* INSERT: Bonus Names - Full copy from original doc */}
                  {bonus.name}
                </h4>
              </div>
              <p className="text-lg text-[#2B2D42] italic mb-4 font-medium">
                {/* INSERT: Bonus Benefits - Full copy from original doc */}
                {bonus.benefit}
              </p>
              <div className="space-y-3 mb-4">
                {bonus.bullets.map((bullet, bulletIndex) => (
                  <div key={bulletIndex} className="flex gap-3 items-start">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <p className="text-base text-[#2B2D42] leading-relaxed">
                      {/* INSERT: Bonus Bullet Points - Full copy from original doc */}
                      {bullet}
                    </p>
                  </div>
                ))}
              </div>
              <p className="text-lg font-bold text-primary">
                {/* INSERT: Bonus Values - Full copy from original doc */}
                (Value: {bonus.value})
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
