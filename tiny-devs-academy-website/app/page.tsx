import { ParticleBackground } from "@/components/particle-background"
import { ScrollProgress } from "@/components/scroll-progress"
import { BackToTop } from "@/components/back-to-top"
import { Navbar } from "@/components/sections/navbar"
import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { WhyEarlySection } from "@/components/sections/why-early"
import { EducationalProposal } from "@/components/sections/educational-proposal"
import { FutureSection } from "@/components/sections/future"
import { CTASection } from "@/components/sections/cta"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <ParticleBackground />
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <WhyEarlySection />
        <EducationalProposal />
        <FutureSection />
        <CTASection />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
