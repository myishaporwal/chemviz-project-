import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpDown, ChevronLeft, ChevronRight, Table2 } from "lucide-react";
import type { EquipmentRow } from "@/lib/equipment";

interface DataTableProps {
  data: EquipmentRow[];
}

type SortKey = keyof EquipmentRow;

const PAGE_SIZE = 8;

export default function DataTable({ data }: DataTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("equipment_name");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(0);
  const [filterType, setFilterType] = useState<string>("all");

  const types = Array.from(new Set(data.map(d => d.type)));
  const filtered = filterType === "all" ? data : data.filter(d => d.type === filterType);

  const sorted = [...filtered].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (typeof aVal === "number" && typeof bVal === "number") return sortAsc ? aVal - bVal : bVal - aVal;
    return sortAsc
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const pageData = sorted.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const handleSort = (key: SortKey) => {
    if (key === sortKey) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  };

  const columns: { key: SortKey; label: string }[] = [
    { key: "equipment_name", label: "Equipment" },
    { key: "type", label: "Type" },
    { key: "flowrate", label: "Flowrate" },
    { key: "pressure", label: "Pressure" },
    { key: "temperature", label: "Temp (°)" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="glass-card-elevated overflow-hidden"
    >
      {/* Header + Filter bar */}
      <div className="p-5 border-b border-border/50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Table2 className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold text-foreground">Equipment Data</h3>
          </div>
          <span className="text-xs text-muted-foreground">{sorted.length} records</span>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          <button
            onClick={() => { setFilterType("all"); setPage(0); }}
            className={`filter-chip ${
              filterType === "all" ? "filter-chip-active" : "filter-chip-inactive"
            }`}
          >
            All ({data.length})
          </button>
          {types.map(t => (
            <button
              key={t}
              onClick={() => { setFilterType(t); setPage(0); }}
              className={`filter-chip ${
                filterType === t ? "filter-chip-active" : "filter-chip-inactive"
              }`}
            >
              {t} ({data.filter(d => d.type === t).length})
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/40">
              {columns.map(col => (
                <th
                  key={col.key}
                  onClick={() => handleSort(col.key)}
                  className="text-left px-5 py-3.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-widest cursor-pointer hover:text-foreground transition-colors select-none"
                >
                  <span className="flex items-center gap-1.5">
                    {col.label}
                    <ArrowUpDown className={`h-3 w-3 transition-colors ${sortKey === col.key ? 'text-primary' : ''}`} />
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {pageData.map((row, i) => (
              <motion.tr
                key={i}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.025 }}
                className="border-b border-border/20 hover:bg-secondary/30 transition-colors"
              >
                <td className="px-5 py-3.5 text-sm font-medium text-foreground">{row.equipment_name}</td>
                <td className="px-5 py-3.5">
                  <span className="badge-type">{row.type}</span>
                </td>
                <td className="px-5 py-3.5 text-sm font-mono text-foreground tabular-nums">{row.flowrate.toFixed(1)}</td>
                <td className="px-5 py-3.5 text-sm font-mono text-foreground tabular-nums">{row.pressure.toFixed(1)}</td>
                <td className="px-5 py-3.5 text-sm font-mono text-foreground tabular-nums">{row.temperature.toFixed(1)}°</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-3.5 border-t border-border/40">
          <span className="text-xs text-muted-foreground">
            {page * PAGE_SIZE + 1}–{Math.min((page + 1) * PAGE_SIZE, sorted.length)} of {sorted.length}
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-secondary disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="h-8 w-8 rounded-lg flex items-center justify-center hover:bg-secondary disabled:opacity-30 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
