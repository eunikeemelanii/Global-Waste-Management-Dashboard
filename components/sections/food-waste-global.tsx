"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

// Data utama
const foodWasteData = [
  { year: "Global 2022", total: 1032, perCapita: 132, household: 60, service: 27.6, retail: 12.4 },
  { year: "Global 2023", total: 1065, perCapita: 134, household: 60, service: 27.6, retail: 12.4 },
  { year: "Global 2024", total: 1078, perCapita: 136, household: 60, service: 27.6, retail: 12.4 },
  { year: "Indonesia", total: 20.93, perCapita: 77, household: 55, service: 25, retail: 20 },
]

// Data Top Producers (saya tambahkan properti 'code' untuk referensi bendera)
const topProducers = [
  { region: "China", code: "CN", waste: 78, perCapita: 55, household: 58, service: 30, retail: 12 },
  { region: "United States", code: "US", waste: 39.5, perCapita: 125, household: 26, service: 26, retail: 11 },
  { region: "EU-27", code: "EU", waste: 59.2, perCapita: 132, household: 62, service: 28, retail: 10 },
  { region: "India", code: "IN", waste: 68.7, perCapita: 50, household: 60, service: 20, retail: 20 },
  { region: "Indonesia", code: "ID", waste: 20.93, perCapita: 77, household: 55, service: 25, retail: 20 },
]

// Fungsi helper sederhana untuk mendapatkan bendera emoji berdasarkan kode negara
// Anda bisa mengganti ini dengan <img> jika ingin menggunakan file gambar
const getFlagEmoji = (code: string) => {
  if (code === 'EU') return '🇪🇺';
  
  const codePoints = code
    .toUpperCase()
    .split('')
    .map(char =>  127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

export default function FoodWasteGlobal() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4">Food Waste Global</h2>
        <p className="text-[#a0a0a0] mb-12">Global food waste trends and regional breakdown (2022-2024)</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <div className="mb-6">
              <p className="text-sm text-[#a0a0a0] mb-1">Global Food Waste 2024</p>
              <p className="text-4xl font-bold text-[#d97706]">1,078M</p>
              <p className="text-sm text-[#a0a0a0]">Million Tons</p>
            </div>
          </Card>
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
            <div className="mb-6">
              <p className="text-sm text-[#a0a0a0] mb-1">Indonesia Food Waste 2024</p>
              <p className="text-4xl font-bold text-[#2d7d4f]">20.93M</p>
              <p className="text-sm text-[#a0a0a0]">Million Tons</p>
            </div>
          </Card>
        </div>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 mb-8">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-4">Global Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={foodWasteData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2d2d2d" />
              <XAxis dataKey="year" stroke="#a0a0a0" />
              <YAxis stroke="#a0a0a0" />
              <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #2d7d4f" }} />
              <Legend />
              <Line type="monotone" dataKey="total" stroke="#d97706" strokeWidth={2} name="Total Food Waste (M tons)" />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6">
          <h3 className="text-xl font-semibold text-[#f5f5f5] mb-6">Top Producers & Source Breakdown</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#2d2d2d]">
                  <th className="text-left py-3 px-4 text-[#7cc576] font-semibold">Region</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">Total (M tons)</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">Per Capita (kg/yr)</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">Household %</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">Food Service %</th>
                  <th className="text-right py-3 px-4 text-[#7cc576] font-semibold">Retail %</th>
                </tr>
              </thead>
              <tbody>
                {topProducers.map((item, idx) => (
                  <tr key={idx} className="border-b border-[#2d2d2d] hover:bg-[rgba(26,26,26,0.5)] transition group">
                    <td className="py-3 px-4 text-[#f5f5f5] font-semibold flex items-center gap-3">
                      {/* Menampilkan Bendera */}
                      <span className="text-xl shadow-sm" role="img" aria-label={item.region}>
                        {getFlagEmoji(item.code)}
                      </span>
                      {item.region}
                    </td>
                    <td className="py-3 px-4 text-right text-[#a0a0a0] group-hover:text-white transition">{item.waste.toFixed(2)}</td>
                    <td className="py-3 px-4 text-right text-[#a0a0a0]">{item.perCapita}</td>
                    <td className="py-3 px-4 text-right text-[#a0a0a0]">{item.household}%</td>
                    <td className="py-3 px-4 text-right text-[#a0a0a0]">{item.service}%</td>
                    <td className="py-3 px-4 text-right text-[#2d7d4f] font-semibold">{item.retail}%</td>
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
