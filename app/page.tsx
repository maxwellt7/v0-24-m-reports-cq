import { HeroSection } from "@/components/sections/hero-section"
import { ProblemAgitationSection } from "@/components/sections/problem-agitation-section"
import { PotentialParadoxSection } from "@/components/sections/potential-paradox-section"
import { SolutionIntroSection } from "@/components/sections/solution-intro-section"
import { BenefitStackSection } from "@/components/sections/benefit-stack-section"
import { FounderLetterSection } from "@/components/sections/founder-letter-section"
import { NoFrictionPitchSection } from "@/components/sections/no-friction-pitch-section"
import { UrgencySection } from "@/components/sections/urgency-section"
import { ValueStackSection } from "@/components/sections/value-stack-section"
import { BonusStackSection } from "@/components/sections/bonus-stack-section"
import { PriceRevealSection } from "@/components/sections/price-reveal-section"
import { HowItWorksSection } from "@/components/sections/how-it-works-section"
import { GuaranteeSection } from "@/components/sections/guarantee-section"
import { FinalCTASection } from "@/components/sections/final-cta-section"
import { FAQSection } from "@/components/sections/faq-section"

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <ProblemAgitationSection />
      <PotentialParadoxSection />
      <SolutionIntroSection />
      <BenefitStackSection />
      <FounderLetterSection />
      <NoFrictionPitchSection />
      <UrgencySection />
      <ValueStackSection />
      <BonusStackSection />
      <PriceRevealSection />
      <HowItWorksSection />
      <GuaranteeSection />
      <FinalCTASection />
      <FAQSection />
    </main>
  )
}
