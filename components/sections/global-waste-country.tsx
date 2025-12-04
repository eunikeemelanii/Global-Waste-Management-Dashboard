"use client"

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ScatterChart,
  Scatter,
} from "recharts"
import { Card } from "@/components/ui/card"

const countryData = [
  { country: "China", waste: 520, perCapita: 370, recycling: 32 },
  { country: "US", waste: 297, perCapita: 951, recycling: 32 },
  { country: "India", waste: 277, perCapita: 190, recycling: 20 },
  { country: "Indonesia", waste: 33.8, perCapita: 125, recycling: 39 },
  { country: "Brazil", waste: 93, perCapita: 455, recycling: 30 },
  { country: "Russia", waste: 89, perCapita: 615, recycling: 15 },
  { country: "Japan", waste: 74, perCapita: 583, recycling: 54 },
  { country: "Germany", waste: 49, perCapita: 590, recycling: 68 },
  { country: "Mexico", waste: 53, perCapita: 400, recycling: 8 },
  { country: "Egypt", waste: 36, perCapita: 350, recycling: 12 },
]

const topCountries = countryData.slice(0, 10)

export default function GlobalWasteByCountry() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4">Global Waste By Country</h2>
        <p className="text-[#a0a0a0] mb-12">Waste generation and per capita metrics (2024)</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Total Waste Generation</h3>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={topCountries} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
                <XAxis type="number" stroke="#a0a0a0" />
                <YAxis dataKey="country" type="category" stroke="#a0a0a0" width={80} tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
                <Bar dataKey="waste" fill="#2d7d4f" name="Million Tons" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Per Capita vs Recycling Rate</h3>
            <ResponsiveContainer width="100%" height={350}>
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
                <XAxis dataKey="perCapita" name="Per Capita kg/person/year" stroke="#a0a0a0" type="number" />
                <YAxis dataKey="recycling" name="Recycling Rate %" stroke="#a0a0a0" type="number" />
                <Tooltip
                  cursor={{ strokeDasharray: "3 3" }}
                  contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }}
                />
                <Scatter name="Countries" data={topCountries} fill="#7cc576" />
              </ScatterChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 mt-8">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-6">Country Comparison Table</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#2d2d2d]">
                  <th className="text-left py-3 px-4 text-[#7cc576] font-semibold">Country</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">Total Waste (M tons)</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">Per Capita (kg/person)</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">Recycling Rate %</th>
                </tr>
              </thead>
              <tbody>
                {topCountries.map((item, idx) => (
                  <tr key={idx} className="border-b border-[#2d2d2d] hover:bg-[rgba(26,26,26,0.5)] transition">
                    <td className="py-3 px-4 text-[#f5f5f5]">{item.country}</td>
                    <td className="py-3 px-4 text-right text-[#a0a0a0]">{item.waste.toFixed(1)}</td>
                    <td className="py-3 px-4 text-right text-[#a0a0a0]">{item.perCapita}</td>
                    <td className="py-3 px-4 text-right">
                      <span className="text-[#7cc576] font-semibold">{item.recycling}%</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}
