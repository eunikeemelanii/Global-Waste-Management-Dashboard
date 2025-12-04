"use client"

import {
  LineChart,
  Line,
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

const projectionData = [
  { year: 2024, total: 33.8, food: 13.48, plastic: 6.33, managed: 59.4, unmanaged: 40.6, co2: 10.14 },
  { year: 2025, total: 34.5, food: 13.77, plastic: 6.46, managed: 61, unmanaged: 39, co2: 10.35 },
  { year: 2026, total: 35.2, food: 14.05, plastic: 6.59, managed: 62.5, unmanaged: 37.5, co2: 10.56 },
  { year: 2027, total: 35.9, food: 14.34, plastic: 6.72, managed: 64, unmanaged: 36, co2: 10.8 },
  { year: 2030, total: 37.5, food: 14.98, plastic: 7.01, managed: 70, unmanaged: 30, co2: 10.8 },
]

export default function IndonesiaProjection() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4">Indonesia Projection 2025</h2>
        <p className="text-[#a0a0a0] mb-12">Future waste metrics forecast through 2030</p>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 mb-8">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Total Waste Projection</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={projectionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
              <XAxis dataKey="year" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
              <Legend />
              <Line
                type="monotone"
                dataKey="total"
                stroke="#7cc576"
                strokeWidth={2}
                name="Total Waste (Million Tons)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Waste Composition Trend</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
                <XAxis dataKey="year" stroke="#a0a0a0" />
                <YAxis stroke="#a0a0a0" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
                <Legend />
                <Bar dataKey="food" fill="#d97706" name="Food Waste" />
                <Bar dataKey="plastic" fill="#2d7d4f" name="Plastic Waste" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Management Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={projectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
                <XAxis dataKey="year" stroke="#a0a0a0" />
                <YAxis stroke="#a0a0a0" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
                <Legend />
                <Line type="monotone" dataKey="managed" stroke="#7cc576" strokeWidth={2} name="Managed Waste %" />
                <Line type="monotone" dataKey="unmanaged" stroke="#d97706" strokeWidth={2} name="Unmanaged Waste %" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-6">Detailed Projections</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#2d2d2d]">
                  <th className="text-left py-3 px-4 text-[#7cc576] font-semibold">Metric</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">2024 Actual</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">2025 Projected</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">2026 Projected</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">2030 Projected</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[#2d2d2d] hover:bg-[rgba(26,26,26,0.5)] transition">
                  <td className="py-3 px-4 text-[#f5f5f5]">Total Waste (Million Tons)</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">33.8</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">34.5</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">35.2</td>
                  <td className="py-3 px-4 text-right text-[#7cc576] font-semibold">37.5</td>
                </tr>
                <tr className="border-b border-[#2d2d2d] hover:bg-[rgba(26,26,26,0.5)] transition">
                  <td className="py-3 px-4 text-[#f5f5f5]">Food Waste (Million Tons)</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">13.48</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">13.77</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">14.05</td>
                  <td className="py-3 px-4 text-right text-[#7cc576] font-semibold">14.98</td>
                </tr>
                <tr className="border-b border-[#2d2d2d] hover:bg-[rgba(26,26,26,0.5)] transition">
                  <td className="py-3 px-4 text-[#f5f5f5]">Plastic Waste (Million Tons)</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">6.33</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">6.46</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">6.59</td>
                  <td className="py-3 px-4 text-right text-[#7cc576] font-semibold">7.01</td>
                </tr>
                <tr className="border-b border-[#2d2d2d] hover:bg-[rgba(26,26,26,0.5)] transition">
                  <td className="py-3 px-4 text-[#f5f5f5]">Managed Waste %</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">59.4</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">61</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">62.5</td>
                  <td className="py-3 px-4 text-right text-[#7cc576] font-semibold">70</td>
                </tr>
                <tr className="border-b border-[#2d2d2d] hover:bg-[rgba(26,26,26,0.5)] transition">
                  <td className="py-3 px-4 text-[#f5f5f5]">CO₂ from Waste (Million Tons)</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">10.14</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">10.35</td>
                  <td className="py-3 px-4 text-right text-[#a0a0a0]">10.56</td>
                  <td className="py-3 px-4 text-right text-[#d97706] font-semibold">10.8</td>
                </tr>
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  )
}
