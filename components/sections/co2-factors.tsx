"use client"

import { Card } from "@/components/ui/card"

const emissionFactors = [
  { method: "Landfill (with gas capture)", factor: 50, notes: "Best case with methane capture" },
  { method: "Landfill (without gas capture)", factor: 300, notes: "Standard landfill operation" },
  { method: "Open Dump", factor: 400, notes: "Uncontrolled decomposition" },
  { method: "Incineration (standard)", factor: 500, notes: "Basic combustion" },
  { method: "Incineration (energy recovery)", factor: 200, notes: "With electricity generation" },
  { method: "Composting (aerobic)", factor: 10, notes: "Minimal emissions" },
  { method: "Recycling/Reuse Average", factor: 30, notes: "Reduced from virgin material" },
  { method: "Food Waste (Anaerobic Digestion)", factor: 30, notes: "Biogas production" },
  { method: "Waste Transport (per 100km)", factor: 50, notes: "Average transport emissions" },
]

export default function CO2EmissionFactors() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4">CO₂ Emission Factors</h2>
        <p className="text-[#a0a0a0] mb-12">Emission coefficients for different waste management methods</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="gradient-green-to-lime p-6 rounded-lg">
            <p className="text-sm font-semibold mb-2 text-[#0f0f0f] opacity-90">Lowest Emissions</p>
            <p className="text-3xl font-bold text-[#0f0f0f]">10</p>
            <p className="text-sm text-[#0f0f0f] opacity-75 mt-2">kg CO₂e/ton</p>
            <p className="text-xs text-[#0f0f0f] opacity-75 mt-3">Composting (Aerobic)</p>
          </Card>
          <Card className="bg-[#8b7355] p-6 rounded-lg">
            <p className="text-sm font-semibold mb-2 text-[#f5f5f5]">Average</p>
            <p className="text-3xl font-bold text-[#f5f5f5]">200</p>
            <p className="text-sm text-[#f5f5f5] opacity-75 mt-2">kg CO₂e/ton</p>
            <p className="text-xs text-[#f5f5f5] opacity-75 mt-3">Incineration (Energy Recovery)</p>
          </Card>
          <Card className="bg-[#d97706] p-6 rounded-lg">
            <p className="text-sm font-semibold mb-2 text-[#f5f5f5]">Highest Emissions</p>
            <p className="text-3xl font-bold text-[#f5f5f5]">500</p>
            <p className="text-sm text-[#f5f5f5] opacity-75 mt-2">kg CO₂e/ton</p>
            <p className="text-xs text-[#f5f5f5] opacity-75 mt-3">Incineration (Standard)</p>
          </Card>
        </div>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 mb-8">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-6">Detailed Emission Factors by Method</h3>
          <div className="space-y-4">
            {emissionFactors.map((item, idx) => (
              <div key={idx} className="border-l-4 border-[#2d7d4f] p-4 bg-[rgba(26,26,26,0.5)] rounded">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-[#f5f5f5]">{item.method}</h4>
                    <p className="text-sm text-[#a0a0a0] mt-1">{item.notes}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-[#7cc576]">{item.factor}</p>
                    <p className="text-xs text-[#a0a0a0]">kg CO₂e/ton</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-6">Recommendations by Emission Level</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="gradient-green-to-lime p-4 rounded-lg">
              <h4 className="font-semibold mb-3 text-[#0f0f0f]">Green Tier (≤50 kg CO₂e/ton)</h4>
              <ul className="text-sm space-y-2 text-[#0f0f0f]">
                <li>✓ Composting (Aerobic)</li>
                <li>✓ Landfill with gas capture</li>
                <li>✓ Recycling/Reuse programs</li>
              </ul>
              <p className="text-xs mt-3 text-[#0f0f0f] opacity-75">Priority methods for reducing emissions</p>
            </div>

            <div className="bg-[#8b7355] p-4 rounded-lg">
              <h4 className="font-semibold mb-3 text-[#f5f5f5]">Moderate Tier (100-250 kg CO₂e/ton)</h4>
              <ul className="text-sm space-y-2 text-[#f5f5f5]">
                <li>• Incineration with energy recovery</li>
                <li>• Anaerobic digestion</li>
                <li>• Managed landfills</li>
              </ul>
              <p className="text-xs mt-3 text-[#f5f5f5] opacity-75">Transition methods with moderate impact</p>
            </div>

            <div className="bg-[#d97706] p-4 rounded-lg">
              <h4 className="font-semibold mb-3 text-[#f5f5f5]">High Tier (300+ kg CO₂e/ton)</h4>
              <ul className="text-sm space-y-2 text-[#f5f5f5]">
                <li>✗ Standard landfill</li>
                <li>✗ Open dump</li>
                <li>✗ Incineration (basic)</li>
              </ul>
              <p className="text-xs mt-3 text-[#f5f5f5] opacity-75">Methods to minimize or transition from</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
