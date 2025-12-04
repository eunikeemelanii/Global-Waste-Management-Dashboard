"use client"

import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card } from "@/components/ui/card"

const eWasteData = [
  { year: 2021, global: 57, indonesia: 225, recycling: 22.5, growth: 3.5 },
  { year: 2022, global: 62, indonesia: 248, recycling: 22.3, growth: 8.8 },
  { year: 2023, global: 65.4, indonesia: 273, recycling: 21.5, growth: 5.5 },
  { year: 2024, global: 67.3, indonesia: 289, recycling: 21, growth: 2.9 },
  { year: 2025, global: 72, indonesia: 320, recycling: 20, growth: 4 },
  { year: 2030, global: 82, indonesia: 420, recycling: 20, growth: 4 },
]

export default function EWasteStatistics() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4">E-Waste Statistics</h2>
        <p className="text-[#a0a0a0] mb-12">Global and Indonesian electronic waste trends (2021-2030)</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <div className="mb-6">
              <p className="text-sm text-[#a0a0a0] mb-1">Global E-Waste 2024</p>
              <p className="text-4xl font-bold text-[#7cc576]">67.3M</p>
              <p className="text-sm text-[#a0a0a0]">Million Tons</p>
            </div>
          </Card>
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <div className="mb-6">
              <p className="text-sm text-[#a0a0a0] mb-1">Indonesia E-Waste 2024</p>
              <p className="text-4xl font-bold text-[#d97706]">289K</p>
              <p className="text-sm text-[#a0a0a0]">Thousand Tons</p>
            </div>
          </Card>
        </div>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 mb-8">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">E-Waste Trend (2021-2030)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={eWasteData}>
              <defs>
                <linearGradient id="colorGlobal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2d7d4f" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#2d7d4f" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorIndonesia" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d97706" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#d97706" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
              <XAxis dataKey="year" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
              <Legend />
              <Area
                type="monotone"
                dataKey="global"
                stroke="#2d7d4f"
                fillOpacity={1}
                fill="url(#colorGlobal)"
                name="Global (Million Tons)"
              />
              <Area
                type="monotone"
                dataKey="indonesia"
                stroke="#d97706"
                fillOpacity={1}
                fill="url(#colorIndonesia)"
                name="Indonesia (Thousand Tons)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Recycling Rate Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={eWasteData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
                <XAxis dataKey="year" stroke="#a0a0a0" />
                <YAxis stroke="#a0a0a0" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="recycling"
                  stroke="#7cc576"
                  strokeWidth={2}
                  name="Documented Recycling Rate %"
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Growth Rate</h3>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={eWasteData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
                <XAxis dataKey="year" stroke="#a0a0a0" />
                <YAxis stroke="#a0a0a0" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
                <Legend />
                <Line type="monotone" dataKey="growth" stroke="#d97706" strokeWidth={2} name="Growth Rate %" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </div>
      </div>
    </div>
  )
}
