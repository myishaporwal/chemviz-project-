import { motion } from "framer-motion";
import { Activity, Gauge, Thermometer, Box, TrendingUp } from "lucide-react";
import type { SummaryStats } from "@/lib/equipment";

interface StatsCardsProps {
  stats: SummaryStats;
}

const cards = [
  {
    key: "totalEquipment" as const,
    label: "Total Equipment",
    icon: Box,
    format: (v: number) => v.toString(),
    sub: null,
    color: "160 84% 44%",
  },
  {
    key: "avgFlowrate" as const,
    label: "Avg Flowrate",
    icon: Activity,
    format: (v: number) => v.toFixed(1),
    sub: (s: SummaryStats) => `${s.minFlowrate.toFixed(1)} – ${s.maxFlowrate.toFixed(1)}`,
    color: "210 78% 56%",
  },
  {
    key: "avgPressure" as const,
    label: "Avg Pressure",
    icon: Gauge,
    format: (v: number) => v.toFixed(1),
    sub: (s: SummaryStats) => `${s.minPressure.toFixed(1)} – ${s.maxPressure.toFixed(1)}`,
    color: "262 60% 58%",
  },
  {
    key: "avgTemperature" as const,
    label: "Avg Temperature",
    icon: Thermometer,
    format: (v: number) => v.toFixed(1) + "°",
    sub: (s: SummaryStats) => `${s.minTemperature.toFixed(1)}° – ${s.maxTemperature.toFixed(1)}°`,
    color: "38 92% 56%",
  },
];

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.key}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
          className="stat-card"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-muted-foreground text-xs font-medium uppercase tracking-wider">{card.label}</span>
            <div
              className="h-8 w-8 rounded-lg flex items-center justify-center"
              style={{ background: `hsl(${card.color} / 0.1)` }}
            >
              <card.icon className="h-4 w-4" style={{ color: `hsl(${card.color})` }} />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground font-mono tracking-tight">
            {card.format(stats[card.key])}
          </p>
          {card.sub && (
            <div className="flex items-center gap-1.5 mt-3">
              <TrendingUp className="h-3 w-3 text-muted-foreground" />
              <p className="text-xs text-muted-foreground">
                Range: {card.sub(stats)}
              </p>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
