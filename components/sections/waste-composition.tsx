"use client"

import { useState } from "react"
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from "recharts"
import { Card } from "@/components/ui/card"

const compositionData = [
  { name: "Food Waste", value: 39.87 },
  { name: "Plastic", value: 18.71 },
  { name: "Wood/Twigs", value: 11.31 },
  { name: "Paper", value: 10.72 },
  { name: "Metal", value: 3.36 },
  { name: "Glass", value: 2.55 },
  { name: "Textiles", value: 2.79 },
  { name: "Rubber/Leather", value: 2.32 },
  { name: "Others", value: 6.64 },
]

const COLORS = [
  "#d97706", "#2d7d4f", "#8b7355", "#d4a574", "#a0a0a0", 
  "#c0c0c0", "#b89968", "#7cc576", "#4a5568"
]

const detailData = [
  { type: "Food Waste", percentage: 39.87, tons: 13.48 },
  { type: "Plastic", percentage: 18.71, tons: 6.33 },
  { type: "Wood/Twigs", percentage: 11.31, tons: 3.82 },
  { type: "Paper", percentage: 10.72, tons: 3.63 },
  { type: "Metal", percentage: 3.36, tons: 1.14 },
  { type: "Glass", percentage: 2.55, tons: 0.86 },
  { type: "Textiles", percentage: 2.79, tons: 0.94 },
  { type: "Rubber/Leather", percentage: 2.32, tons: 0.78 },
  { type: "Others", percentage: 6.64, tons: 2.25 },
]

// Custom Active Shape untuk efek hover yang cantik
const renderActiveShape = (props: any) => {
  const { cx, cy, innerRadius, outerRadius, startAngle, endAngle, fill, payload } = props;

  return (
    <g>
      {/* Teks di tengah Donut */}
      <text x={cx} y={cy} dy={-10} textAnchor="middle" fill="#f5f5f5" className="text-lg font-bold">
        {payload.name}
      </text>
      <text x={cx} y={cy} dy={20} textAnchor="middle" fill="#a0a0a0" className="text-sm">
        {`${(payload.value).toFixed(2)}%`}
      </text>

      {/* Sector Utama yang membesar */}
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 10} // Membesar saat hover
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        cornerRadius={6} // Sudut melengkung
      />
      {/* Ring luar tipis untuk efek glowing/fokus */}
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 15}
        outerRadius={outerRadius + 17}
        fill={fill}
      />
    </g>
  );
};

export default function WasteComposition() {
  const [activeIndex, setActiveIndex] = useState(0);

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] p-8 md:p-12 font-sans">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-[#f5f5f5] mb-4 tracking-tight">
          Waste Composition <span className="text-[#2d7d4f]">Indonesia</span>
        </h2>
        <p className="text-[#a0a0a0] mb-12 text-lg">Distribution by waste type (2024 Data)</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* CHART SECTION */}
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute top-4 left-4 text-[#525252] text-xs uppercase tracking-wider font-semibold">
              Interactive Visualization
            </div>
            <ResponsiveContainer width="100%" height={400}>
              <PieChart>
                <Pie
                  activeIndex={activeIndex}
                  activeShape={renderActiveShape}
                  data={compositionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={85} // Membuat lubang tengah (Donut)
                  outerRadius={130}
                  paddingAngle={3} // Jarak antar slice
                  dataKey="value"
                  onMouseEnter={onPieEnter}
                  stroke="none"
                >
                  {compositionData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={COLORS[index % COLORS.length]}
                      strokeWidth={0}
                    />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <p className="text-xs text-[#525252] mt-2">Hover over segments for details</p>
          </Card>

          {/* DETAILS SECTION */}
          <Card className="bg-[#0f0f0f] border border-[#2d2d2d] p-6 flex flex-col">
            <h3 className="text-xl font-semibold text-[#f5f5f5] mb-6 flex items-center gap-2">
              Waste Type Breakdown
              <span className="text-xs font-normal px-2 py-1 rounded-full bg-[#2d2d2d] text-[#a0a0a0]">
                Total: 100%
              </span>
            </h3>
            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {detailData.map((item, idx) => (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveIndex(idx)} // Sinkronisasi hover list ke chart
                  className={`flex items-center justify-between p-3 rounded-lg border transition-all duration-200 cursor-pointer ${
                    activeIndex === idx 
                      ? "bg-[#1a1a1a] border-[#2d7d4f] scale-[1.02]" 
                      : "bg-[rgba(26,26,26,0.5)] border-[#2d2d2d] hover:border-[#525252]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div 
                      className={`w-3 h-10 rounded-full transition-all duration-300 ${activeIndex === idx ? 'opacity-100' : 'opacity-60'}`}
                      style={{ backgroundColor: COLORS[idx] }} 
                    />
                    <div>
                      <p className={`font-semibold text-sm transition-colors ${activeIndex === idx ? 'text-white' : 'text-[#f5f5f5]'}`}>
                        {item.type}
                      </p>
                      <p className="text-xs text-[#a0a0a0] mt-0.5">
                        {item.tons} Million tons
                      </p>
                    </div>
                  </div>
                  <span className={`font-mono font-bold text-lg ${activeIndex === idx ? 'text-[#7cc576]' : 'text-[#525252]'}`}>
                    {item.percentage}%
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
