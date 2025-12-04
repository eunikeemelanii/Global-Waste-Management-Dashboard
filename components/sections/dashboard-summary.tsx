"use client"

import { Card } from "@/components/ui/card"
import { TrendingUp, AlertCircle, CheckCircle } from "lucide-react"

const keyIndicators = [
  {
    title: "Indonesia Total Waste",
    value: "33.8",
    unit: "Million Tons",
    year: "2024",
    source: "Ministry KLHK",
    trend: "up",
    change: "+2.4%",
    icon: AlertCircle,
  },
  {
    title: "Indonesia Food Waste",
    value: "20.93",
    unit: "Million Tons",
    year: "2024",
    source: "IFPRI/Ministry",
    trend: "up",
    change: "+1.2%",
    icon: TrendingUp,
  },
  {
    title: "Indonesia E-Waste",
    value: "289",
    unit: "Thousand Tons",
    year: "2024",
    source: "Global E-waste Monitor",
    trend: "up",
    change: "+5.5%",
    icon: TrendingUp,
  },
  {
    title: "Global Total Waste",
    value: "2,100",
    unit: "Million Tons",
    year: "2024",
    source: "Global E-waste Monitor",
    trend: "up",
    change: "+2.1%",
    icon: AlertCircle,
  },
  {
    title: "Global Food Waste",
    value: "1,078",
    unit: "Million Tons",
    year: "2024",
    source: "UNEP",
    trend: "up",
    change: "+1.2%",
    icon: TrendingUp,
  },
  {
    title: "Global E-waste",
    value: "67.3",
    unit: "Million Tons",
    year: "2024",
    source: "Global E-waste Monitor",
    trend: "up",
    change: "+2.9%",
    icon: TrendingUp,
  },
  {
    title: "Global Waste CO₂",
    value: "630",
    unit: "Million Tons CO₂e",
    year: "2024",
    source: "Calculated",
    trend: "up",
    change: "+2.4%",
    icon: AlertCircle,
  },
  {
    title: "Indonesia Waste CO₂",
    value: "10.14",
    unit: "Million Tons CO₂e",
    year: "2024",
    source: "Calculated",
    trend: "up",
    change: "+2.1%",
    icon: AlertCircle,
  },
  {
    title: "Recycling Rate Global",
    value: "30",
    unit: "%",
    year: "2024",
    source: "UN Data",
    trend: "up",
    change: "+0.5%",
    icon: CheckCircle,
  },
  {
    title: "Recycling Rate Indonesia",
    value: "39",
    unit: "%",
    year: "2024",
    source: "Ministry KLHK",
    trend: "down",
    change: "-1.2%",
    icon: CheckCircle,
  },
  {
    title: "Indonesia 2029 Target",
    value: "100",
    unit: "%",
    year: "Projected",
    source: "Government",
    trend: "up",
    change: "Goal",
    icon: TrendingUp,
  },
  {
    title: "Landfill Capacity Left",
    value: "4",
    unit: "Years",
    year: "2024",
    source: "Ministry KLHK",
    trend: "down",
    change: "-0.5yr/yr",
    icon: AlertCircle,
  },
]

export default function DashboardSummary() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4">Dashboard Summary</h2>
        <p className="text-[#a0a0a0] mb-12">Key indicators and metrics at a glance</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {keyIndicators.map((indicator, idx) => {
            const Icon = indicator.icon
            return (
              <Card
                key={idx}
                className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 hover:border-[#2d7d4f] transition-colors"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <p className="text-sm text-[#a0a0a0] mb-1">{indicator.title}</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-3xl font-bold text-[#7cc576]">{indicator.value}</p>
                      <p className="text-sm text-[#a0a0a0]">{indicator.unit}</p>
                    </div>
                  </div>
                  <Icon className={`w-5 h-5 ${indicator.trend === "up" ? "text-[#d97706]" : "text-[#2d7d4f]"}`} />
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div>
                    <p className="text-[#a0a0a0]">Year: {indicator.year}</p>
                    <p className="text-[#a0a0a0]">Source: {indicator.source}</p>
                  </div>
                  <div
                    className={`text-right font-semibold ${indicator.trend === "up" ? "text-[#d97706]" : "text-[#2d7d4f]"}`}
                  >
                    {indicator.change}
                  </div>
                </div>
              </Card>
            )
          })}
        </div>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-8 mt-12">
          <h3 className="text-2xl font-bold text-[#f5f5f5] mb-6">Key Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 border-l-4 border-[#d97706] rounded">
              <p className="text-[#d97706] font-semibold mb-2">⚠️ Critical Issues</p>
              <ul className="text-sm text-[#a0a0a0] space-y-2">
                <li>• Indonesia generates 33.8M tons of waste annually</li>
                <li>• Only 39% of waste is managed properly</li>
                <li>• Landfill capacity will be exhausted in ~4 years</li>
                <li>• E-waste growing at 2.9% annually</li>
              </ul>
            </div>

            <div className="p-4 border-l-4 border-[#2d7d4f] rounded">
              <p className="text-[#2d7d4f] font-semibold mb-2">✓ Positive Trends</p>
              <ul className="text-sm text-[#a0a0a0] space-y-2">
                <li>• Recycling rate: 39% (above global average)</li>
                <li>• Government target: 100% by 2029</li>
                <li>• Managed waste improving yearly</li>
                <li>• Increased awareness and policies</li>
              </ul>
            </div>

            <div className="p-4 border-l-4 border-[#2d7d4f] rounded">
              <p className="text-[#2d7d4f] font-semibold mb-2">📊 Global Context</p>
              <ul className="text-sm text-[#a0a0a0] space-y-2">
                <li>• Global waste: 2,100M tons annually</li>
                <li>• Indonesia accounts for ~1.6% of global waste</li>
                <li>• Lower per capita generation than developed nations</li>
                <li>• Higher recycling rate than global average (30%)</li>
              </ul>
            </div>

            <div className="p-4 border-l-4 border-[#7cc576] rounded">
              <p className="text-[#7cc576] font-semibold mb-2">🎯 Recommendations</p>
              <ul className="text-sm text-[#a0a0a0] space-y-2">
                <li>• Increase waste segregation at source</li>
                <li>• Expand composting programs</li>
                <li>• Improve e-waste recycling infrastructure</li>
                <li>• Implement extended producer responsibility</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
