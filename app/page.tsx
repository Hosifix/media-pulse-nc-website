import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { PilotSection } from "@/components/pilot-section"
import { NewsTicker } from "@/components/news-ticker"
import { Routes } from "@/components/routes"
import { Voices } from "@/components/voices"
import { FactCheck } from "@/components/fact-check"
import { HeroPulse } from "@/components/hero-pulse"
import { Survey } from "@/components/survey"
import { Team } from "@/components/team"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <main className="relative">
      <SiteNav />
      <Hero />
      <NewsTicker />
      <PilotSection />
      <Routes />
      <Voices />
      <FactCheck />
      <HeroPulse />
      <Survey />
      <Team />
      <SiteFooter />
    </main>
  )
}
