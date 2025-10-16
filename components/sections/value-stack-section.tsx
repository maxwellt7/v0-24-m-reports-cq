import { Check } from "lucide-react"

export function ValueStackSection() {
  const gptModules = [
    {
      name: "Your Core Concept GPT",
      benefit: 'Unlock the one truth that turns "meh" messaging into magnetic demand',
      bullets: [
        "Used in 8-figure launches to crystalize offers that were stuck for months.",
        "Once you drop this into your positioning, your market feels why you're different... and finally buys like they believe it.",
      ],
      value: "$197",
    },
    {
      name: "A Dent In The Universe GPT",
      benefit: "Craft a brand that doesn't just sell... it shifts culture",
      bullets: [
        'Based on the frameworks behind Apple, Tesla, and every "movement brand" you admire.',
        'When you align your business with your deeper "why," buyers don\'t just say yes... they become raving fans.',
      ],
      value: "$149",
    },
    {
      name: "The Hidden Obstacles GPT",
      benefit: "Expose the invisible patterns silently killing your momentum",
      bullets: [
        "Pulled from 29 years of coaching founders scaling past $10M.",
        "These blind spots are the real reason you keep hitting the same ceilings... and this AI shows you exactly where they're hiding and how to remove them in just 7 days.",
      ],
      value: "$497",
    },
    {
      name: "Evergreen Event-Driven Marketing GPT",
      benefit: "Create automated urgency that sells while you sleep",
      bullets: [
        "Built from launches that drove record sales weeks... on repeat.",
        "No more one-time adrenaline spikes. You now have a perpetual demand machine stacked behind every funnel.",
      ],
      value: "$255",
    },
    {
      name: "Your Business Blueprint GPT",
      benefit: "Stop guessing. Start executing the exact plan for your model",
      bullets: [
        "This is the architecture behind Strategic Profits' entire 8-figure engine that allows me to build from my strengths and not focus on my weaknesses.",
        "You'll finally see what to focus on... and why most founders are solving the wrong problems entirely.",
      ],
      value: "$317",
    },
    {
      name: "Cracking The Sales Code GPT",
      benefit: "Never write another sales message that falls flat",
      bullets: [
        "Built with the neural patterns behind high-converting VSLs, sales letters, and emails that have moved millions.",
        "Every word your AI writes now closes... because it's wired to convert, not just sound pretty.",
      ],
      value: "$599",
    },
    {
      name: "Drive Marketing GPT",
      benefit: "Get inside your prospect's head... and never leave",
      bullets: [
        "Based on psychological research used by the top DTC brands and cult-like personal brands.",
        'Your GPT taps directly into their "buying brain" and bypasses the resistance completely.',
      ],
      value: "$397",
    },
    {
      name: "Beyond Traffic GPT",
      benefit: "Stop chasing clicks. Start printing cash from what you've already got",
      bullets: [
        "Extracts 3X more revenue from the traffic you already paid for.",
        'You don\'t need "more reach." You need messaging and systems that turn attention into action.',
      ],
      value: "$499",
    },
    {
      name: "Action Hero Handbook GPT",
      benefit: "Effortless action. Stack wins. Build momentum.",
      bullets: [
        "Built from the same models used to create high-performance cultures inside elite businesses.",
        "Watch what happens when action becomes your default and follow-through stops being optional.",
      ],
      value: "$199",
    },
    {
      name: "RealityCheck GPT",
      benefit: "Write copy so dialed in, your audience thinks you read their mind",
      bullets: [
        "Based on behavioral mapping systems used in $1B political campaigns and Fortune 100 brands.",
        "Your GPT gets their beliefs, values, and language right... Every. Single. Time.",
      ],
      value: "$249",
    },
    {
      name: "Your Business Behavior Blueprint GPT",
      benefit: "The 11 behaviors that determine your income, impact, and legacy",
      bullets: [
        "Breaks down what you (and your team) are doing that's silently sabotaging your growth.",
        "Shift these, and your business stops feeling like a boulder and starts flowing like a faucet.",
      ],
      value: "$195",
    },
    {
      name: "The Marketing Revolution GPT",
      benefit: "Traditional marketing is dead. This is what actually works now",
      bullets: [
        "Based on my frameworks that reshaped the entire digital marketing world.",
        "Plug this into your business, and you'll shift from chasing trends to owning your space.",
      ],
      value: "$97",
    },
    {
      name: "The Zenith OS GPT",
      benefit: "The AI-powered mirror that reveals exactly what's slowing you down and fixes it for you",
      bullets: [
        "Leverages all 12 GPTs plus your unique operating patterns to remove friction, dissolve blocks, and supercharge execution.",
        "You stop trying to force success and start flowing into it.",
      ],
      value: "$496",
    },
  ]

  return (
    <section className="w-full bg-gray-50 py-20 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section Headline */}
        <h2 className="text-4xl md:text-6xl font-black text-[#1a1a1a] text-center mb-6 leading-tight">BREAKDOWN</h2>

        {/* Subheadline */}
        <h3 className="text-3xl md:text-5xl font-black text-[#1a1a1a] text-center mb-12 leading-tight">
          EVERYTHING YOU'RE GETTING
        </h3>

        {/* Intro Copy */}
        <p className="text-xl md:text-2xl text-[#2B2D42] text-center mb-16 leading-relaxed">
          You're getting the complete system plus these bonuses...
        </p>

        {/* GPT Module Cards */}
        <div className="space-y-8">
          {gptModules.map((module, index) => (
            <div
              key={index}
              className="bg-white border-2 border-[#e5e5e5] rounded-lg p-8 hover:border-primary transition-colors shadow-sm"
            >
              <h4 className="text-2xl font-black text-[#1a1a1a] mb-3">{module.name}</h4>
              <p className="text-lg text-[#2B2D42] italic mb-4 font-medium">{module.benefit}</p>
              <div className="space-y-3 mb-4">
                {module.bullets.map((bullet, bulletIndex) => (
                  <div key={bulletIndex} className="flex gap-3 items-start">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                    <p className="text-base text-[#2B2D42] leading-relaxed">{bullet}</p>
                  </div>
                ))}
              </div>
              <p className="text-lg font-bold text-primary">(Value: {module.value})</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
