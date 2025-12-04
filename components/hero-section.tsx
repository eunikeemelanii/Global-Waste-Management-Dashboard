import { ChevronDown } from "lucide-react"

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen bg-[#0f0f0f] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Image with Gradient Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url(/bg-hero.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-[#f5f5f5] mb-4 leading-tight">
          Global Waste
          <br />
          <span className="text-[#7cc576]">Management</span>
        </h1>
        <p className="text-xl md:text-2xl text-[#a0a0a0] mb-8 font-light">
          Visualizing environmental impact through data (2021-2025)
        </p>
        
        <div className="flex gap-4 justify-center mb-12">
          <div className="text-center">
            {/* PERUBAHAN DI SINI: Warna jadi Merah (#ef4444) */}
            <p className="text-3xl font-bold text-[#ef4444]">33.8M</p>
            <p className="text-sm text-[#a0a0a0]">Tons/Year Indonesia</p>
          </div>
          
          <div className="w-px bg-[#2d2d2d]" />
          
          <div className="text-center">
            <p className="text-3xl font-bold text-[#d97706]">2,100M</p>
            <p className="text-sm text-[#a0a0a0]">Global E-Waste</p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 z-10 flex flex-col items-center gap-2 animate-bounce">
        <p className="text-sm text-[#a0a0a0] font-light">Scroll to explore</p>
        <ChevronDown className="w-5 h-5 text-[#2d7d4f]" />
      </div>
    </section>
  )
}
