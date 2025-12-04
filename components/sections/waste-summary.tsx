"use client"

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import { Card } from "@/components/ui/card"

const data = [
  { year: 2021, total: 30.4, food: 12.12, plastic: 5.69, managed: 5.69, unmanaged: 64.3 },
  { year: 2022, total: 33.1, food: 13.2, plastic: 6.19, managed: 6.19, unmanaged: 63 },
  { year: 2023, total: 35.2, food: 14.05, plastic: 6.59, managed: 6.59, unmanaged: 60 },
  { year: 2024, total: 33.8, food: 13.48, plastic: 6.33, managed: 5.69, unmanaged: 59.4 },
  { year: 2025, total: 34.5, food: 13.77, plastic: 6.46, managed: 6.46, unmanaged: 61 },
]

export default function WasteSummary() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4">Indonesia Waste Summary</h2>
        <p className="text-[#a0a0a0] mb-12">Comprehensive waste metrics from 2021-2025</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Total Waste Generation</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
                <XAxis dataKey="year" stroke="#a0a0a0" />
                <YAxis stroke="#a0a0a0" />
                <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
                <Legend />
                <Line type="monotone" dataKey="total" stroke="#7cc576" strokeWidth={2} name="Total (Million Tons)" />
              </LineChart>
            </ResponsiveContainer>
          </Card>

          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Waste Composition</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={data}>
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
        </div>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 mt-8">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Management Status</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data}>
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
    </div>
  )
}
