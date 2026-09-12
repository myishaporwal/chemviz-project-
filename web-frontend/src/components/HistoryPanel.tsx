import { motion } from "framer-motion";
import { Clock, FileSpreadsheet, Trash2, History } from "lucide-react";
import type { UploadHistory } from "@/lib/equipment";

interface HistoryPanelProps {
  history: UploadHistory[];
  onSelect: (entry: UploadHistory) => void;
  onDelete: (id: string) => void;
  activeId: string | null;
}

export default function HistoryPanel({ history, onSelect, onDelete, activeId }: HistoryPanelProps) {
  if (history.length === 0) {
    return (
      <div className="glass-card p-8 text-center">
        <div className="h-10 w-10 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: 'hsl(220 8% 46% / 0.1)' }}>
          <Clock className="h-5 w-5 text-muted-foreground/50" />
        </div>
        <p className="text-sm font-medium text-muted-foreground">No uploads yet</p>
        <p className="text-xs text-muted-foreground/50 mt-1">Upload a CSV to get started</p>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="px-4 py-3.5 border-b border-border/40">
        <h3 className="text-xs font-semibold text-foreground uppercase tracking-wider flex items-center gap-2">
          <History className="h-3.5 w-3.5 text-primary" />
          Recent Uploads
        </h3>
      </div>
      <div className="divide-y divide-border/20">
        {history.map((entry, i) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.04 }}
            onClick={() => onSelect(entry)}
            className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-200 group ${
              activeId === entry.id
                ? "bg-primary/8 border-l-2 border-l-primary"
                : "hover:bg-secondary/30 border-l-2 border-l-transparent"
            }`}
          >
            <div className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'hsl(160 84% 44% / 0.08)' }}>
              <FileSpreadsheet className="h-3.5 w-3.5 text-primary/70" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{entry.filename}</p>
              <p className="text-[11px] text-muted-foreground">
                {entry.rowCount} rows • {entry.timestamp.toLocaleString()}
              </p>
            </div>
            <button
              onClick={e => { e.stopPropagation(); onDelete(entry.id); }}
              className="opacity-0 group-hover:opacity-100 h-7 w-7 rounded-lg flex items-center justify-center hover:bg-destructive/15 transition-all"
            >
              <Trash2 className="h-3.5 w-3.5 text-destructive" />
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
