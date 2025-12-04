"use client"

import { useRef, useEffect, useState } from "react"
import HeroSection from "@/components/hero-section"
import WasteSummary from "@/components/sections/waste-summary"
import WasteComposition from "@/components/sections/waste-composition"
import GlobalWasteByCountry from "@/components/sections/global-waste-country"
import EWasteStatistics from "@/components/sections/e-waste-statistics"
import FoodWasteGlobal from "@/components/sections/food-waste-global"
import WasteToCO2 from "@/components/sections/waste-to-co2"
import IndonesiaProjection from "@/components/sections/indonesia-projection"
import CO2EmissionFactors from "@/components/sections/co2-factors"
import DashboardSummary from "@/components/sections/dashboard-summary"

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [currentSection, setCurrentSection] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Array.from(containerRef.current?.children || []).indexOf(entry.target as Element)
            if (index !== -1) {
              setCurrentSection(index)
            }
          }
        })
      },
      { threshold: 0.5 },
    )

    containerRef.current?.children &&
      Array.from(containerRef.current.children).forEach((el) => {
        observer.observe(el)
      })

    return () => observer.disconnect()
  }, [])

  return (
    <main ref={containerRef} className="scroll-snap-type-y-mandatory">
      <HeroSection />
      <section className="scroll-snap-align-start min-h-screen">
        <WasteSummary />
      </section>
      <section className="scroll-snap-align-start min-h-screen">
        <WasteComposition />
      </section>
      <section className="scroll-snap-align-start min-h-screen">
        <GlobalWasteByCountry />
      </section>
      <section className="scroll-snap-align-start min-h-screen">
        <EWasteStatistics />
      </section>
      <section className="scroll-snap-align-start min-h-screen">
        <FoodWasteGlobal />
      </section>
      <section className="scroll-snap-align-start min-h-screen">
        <WasteToCO2 />
      </section>
      <section className="scroll-snap-align-start min-h-screen">
        <IndonesiaProjection />
      </section>
      <section className="scroll-snap-align-start min-h-screen">
        <CO2EmissionFactors />
      </section>
      <section className="scroll-snap-align-start min-h-screen">
        <DashboardSummary />
      </section>
    </main>
  )
}
