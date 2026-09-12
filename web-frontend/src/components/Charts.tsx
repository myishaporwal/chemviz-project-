import React, { useState } from "react";
import type { FC } from "react";
import { motion } from "framer-motion";
import { BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon } from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import type { EquipmentRow, SummaryStats } from "../lib/equipment";

interface ChartsProps {
  data: EquipmentRow[];
  stats: SummaryStats;
}

const COLORS = [
  "hsl(160, 84%, 44%)",
  "hsl(210, 78%, 56%)",
  "hsl(262, 60%, 58%)",
  "hsl(38, 92%, 56%)",
  "hsl(340, 68%, 54%)",
  "hsl(120, 50%, 50%)",
];

type ChartTab = "bar" | "line" | "pie";

const Charts: FC<ChartsProps> = ({ data, stats }) => {
  const [activeTab, setActiveTab] = useState<ChartTab>("bar");

  const tabs: { id: ChartTab; label: string; icon: typeof BarChart3 }[] = [
    { id: "bar", label: "Bar", icon: BarChart3 },
    { id: "line", label: "Line", icon: LineChartIcon },
    { id: "pie", label: "Distribution", icon: PieChartIcon },
  ];

  const pieData = Object.entries(stats.typeDistribution).map(([name, value]) => ({
    name,
    value,
  }));

  const tooltipStyle = {
    contentStyle: {
      background: "hsl(228, 12%, 10%)",
      border: "1px solid hsl(228, 10%, 16%)",
      borderRadius: "10px",
      fontSize: "12px",
      color: "hsl(220, 15%, 94%)",
      boxShadow: "0 8px 32px -8px hsl(0 0% 0% / 0.5)",
    },
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-card-elevated overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-border/50">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Visualizations</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Equipment parameter comparison</p>
        </div>
        <div className="flex gap-1 bg-secondary/50 rounded-lg p-1">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`tab-pill flex items-center gap-1.5 ${
                activeTab === tab.id ? "tab-pill-active" : "tab-pill-inactive"
              }`}
            >
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Charts */}
      <div className="h-[380px] p-5">
        {activeTab === "bar" && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.slice(0, 20)}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(228, 10%, 14%)" />
              <XAxis
                dataKey="equipment_name"
                tick={{ fontSize: 11, fill: "hsl(220, 8%, 46%)" }}
                angle={-30}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 11, fill: "hsl(220, 8%, 46%)" }} />
              <Tooltip {...tooltipStyle} />
              <Legend />
              <Bar dataKey="flowrate" fill={COLORS[0]} radius={[6, 6, 0, 0]} name="Flowrate" />
              <Bar dataKey="pressure" fill={COLORS[1]} radius={[6, 6, 0, 0]} name="Pressure" />
              <Bar dataKey="temperature" fill={COLORS[3]} radius={[6, 6, 0, 0]} name="Temperature" />
            </BarChart>
          </ResponsiveContainer>
        )}

        {activeTab === "line" && (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(228, 10%, 14%)" />
              <XAxis
                dataKey="equipment_name"
                tick={{ fontSize: 11, fill: "hsl(220, 8%, 46%)" }}
                angle={-30}
                textAnchor="end"
                height={60}
              />
              <YAxis tick={{ fontSize: 11, fill: "hsl(220, 8%, 46%)" }} />
              <Tooltip {...tooltipStyle} />
              <Legend />
              <Line type="monotone" dataKey="flowrate" stroke={COLORS[0]} strokeWidth={2} dot={false} name="Flowrate" />
              <Line type="monotone" dataKey="pressure" stroke={COLORS[1]} strokeWidth={2} dot={false} name="Pressure" />
              <Line type="monotone" dataKey="temperature" stroke={COLORS[3]} strokeWidth={2} dot={false} name="Temperature" />
            </LineChart>
          </ResponsiveContainer>
        )}

        {activeTab === "pie" && (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={120}
                innerRadius={65}
                dataKey="value"
                  label={({ name, percent }: { name?: string; percent?: number }) =>
                    `${name ?? ""} ${Math.round((percent ?? 0) * 100)}%`
                  }
                labelLine={{ stroke: "hsl(220, 8%, 46%)" }}
                strokeWidth={2}
                stroke="hsl(228, 14%, 6%)"
              >
                {pieData.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip {...tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </motion.div>
  );
};

export default Charts;
