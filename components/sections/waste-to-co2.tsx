"use client"

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts"
import { Card } from "@/components/ui/card"

const co2Data = [
  { country: "China", waste: 520, co2: 156, landfillFactor: 300, incinerationFactor: 500 },
  { country: "United States", waste: 297, co2: 89.1, landfillFactor: 300, incinerationFactor: 500 },
  { country: "India", waste: 277, co2: 83.1, landfillFactor: 300, incinerationFactor: 500 },
  { country: "Indonesia", waste: 33.8, co2: 10.14, landfillFactor: 300, incinerationFactor: 500 },
  { country: "Brazil", waste: 93, co2: 27.9, landfillFactor: 300, incinerationFactor: 500 },
  { country: "Russia", waste: 89, co2: 26.7, landfillFactor: 300, incinerationFactor: 500 },
  { country: "Japan", waste: 74, co2: 22.2, landfillFactor: 300, incinerationFactor: 500 },
  { country: "Germany", waste: 49, co2: 14.7, landfillFactor: 300, incinerationFactor: 500 },
]

export default function WasteToCO2() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4">Waste to CO₂ Emissions</h2>
        <p className="text-[#a0a0a0] mb-12">Environmental impact of waste management by country (2024)</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <div className="mb-6">
              <p className="text-sm text-[#a0a0a0] mb-1">Global Waste CO₂</p>
              <p className="text-4xl font-bold text-[#2d7d4f]">630M</p>
              <p className="text-sm text-[#a0a0a0]">Million Tons CO₂e</p>
            </div>
          </Card>
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <div className="mb-6">
              <p className="text-sm text-[#a0a0a0] mb-1">Indonesia Waste CO₂</p>
              <p className="text-4xl font-bold text-[#d97706]">10.14M</p>
              <p className="text-sm text-[#a0a0a0]">Million Tons CO₂e</p>
            </div>
          </Card>
        </div>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 mb-8">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Waste Generation vs CO₂ Emissions</h3>
          <ResponsiveContainer width="100%" height={350}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 60, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
              <XAxis
                type="number"
                dataKey="waste"
                name="Annual Waste (Million Tons)"
                stroke="#a0a0a0"
                label={{ value: "Waste (Million Tons)", position: "bottom", offset: 10 }}
              />
              <YAxis
                type="number"
                dataKey="co2"
                name="CO₂ Emissions (Million Tons)"
                stroke="#a0a0a0"
                label={{ value: "CO₂ (Million Tons)", angle: -90, position: "insideLeft" }}
              />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }}
              />
              <Scatter name="Countries" data={co2Data} fill="#7cc576" />
            </ScatterChart>
          </ResponsiveContainer>
        </Card>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Top CO₂ Emitters</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={[...co2Data].sort((a, b) => b.co2 - a.co2).slice(0, 8)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
              <XAxis dataKey="country" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
              <Legend />
              <Bar dataKey="co2" fill="#d97706" name="CO₂ Emissions (Million Tons)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  )
}
