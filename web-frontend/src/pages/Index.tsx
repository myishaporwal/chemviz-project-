import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Beaker, Download, RotateCcw, Sparkles } from "lucide-react";
import CsvUpload from "@/components/CsvUpload";
import StatsCards from "@/components/StatsCards";
import DataTable from "@/components/DataTable";
import Charts from "@/components/Charts";
import HistoryPanel from "@/components/HistoryPanel";
import { computeStats } from "@/lib/equipment";
import { generatePdfReport } from "@/lib/pdfReport";
import type { EquipmentRow, UploadHistory } from "@/lib/equipment";

const MAX_HISTORY = 5;

const Index = () => {
  const [data, setData] = useState<EquipmentRow[]>([]);
  const [currentFilename, setCurrentFilename] = useState<string>("");
  const [history, setHistory] = useState<UploadHistory[]>([]);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);

  const handleDataLoaded = useCallback((rows: EquipmentRow[], filename: string) => {
    setData(rows);
    setCurrentFilename(filename);

    const entry: UploadHistory = {
      id: crypto.randomUUID(),
      filename,
      timestamp: new Date(),
      rowCount: rows.length,
      data: rows,
    };

    setHistory(prev => {
      const updated = [entry, ...prev];
      return updated.slice(0, MAX_HISTORY);
    });
    setActiveHistoryId(entry.id);
  }, []);

  const handleSelectHistory = useCallback((entry: UploadHistory) => {
    setData(entry.data);
    setCurrentFilename(entry.filename);
    setActiveHistoryId(entry.id);
  }, []);

  const handleDeleteHistory = useCallback((id: string) => {
    setHistory(prev => prev.filter(h => h.id !== id));
    if (activeHistoryId === id) {
      setData([]);
      setCurrentFilename("");
      setActiveHistoryId(null);
    }
  }, [activeHistoryId]);

  const handleReset = useCallback(() => {
    setData([]);
    setCurrentFilename("");
    setActiveHistoryId(null);
  }, []);

  const stats = computeStats(data);
  const hasData = data.length > 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border/60" style={{ background: 'linear-gradient(180deg, hsl(228 14% 7%), hsl(228 14% 6% / 0.95))' , backdropFilter: 'blur(16px)' }}>
        <div className="max-w-[1440px] mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, hsl(160 84% 44% / 0.15), hsl(210 78% 56% / 0.1))' }}>
              <Beaker className="h-[18px] w-[18px] text-primary" />
            </div>
            <div>
              <h1 className="text-base font-bold text-foreground tracking-tight leading-tight">ChemViz</h1>
              <p className="text-[11px] text-muted-foreground leading-tight">Equipment Analytics</p>
            </div>
          </div>

          <AnimatePresence>
            {hasData && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-2"
              >
                <button
                  onClick={() => generatePdfReport(data, stats, currentFilename)}
                  className="btn-primary"
                >
                  <Download className="h-4 w-4" />
                  Export PDF
                </button>
                <button
                  onClick={handleReset}
                  className="btn-secondary"
                >
                  <RotateCcw className="h-4 w-4" />
                  New Upload
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-8 py-10">
        <AnimatePresence mode="wait">
          {!hasData ? (
            /* Landing / Upload State */
            <motion.div
              key="landing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-xl mx-auto mt-20"
            >
              <div className="text-center mb-12">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/15 text-primary text-xs font-medium mb-6"
                >
                  <Sparkles className="h-3 w-3" />
                  Chemical Equipment Analysis
                </motion.div>
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.5 }}
                  className="text-4xl font-bold text-foreground mb-4 leading-tight"
                >
                  Analyze Your<br />
                  <span className="text-gradient">Equipment Data</span>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="text-muted-foreground text-base max-w-md mx-auto"
                >
                  Upload CSV data to visualize flowrate, pressure, and temperature across your equipment fleet.
                </motion.p>
              </div>

              <CsvUpload onDataLoaded={handleDataLoaded} />

              {history.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mt-10"
                >
                  <HistoryPanel
                    history={history}
                    onSelect={handleSelectHistory}
                    onDelete={handleDeleteHistory}
                    activeId={activeHistoryId}
                  />
                </motion.div>
              )}
            </motion.div>
          ) : (
            /* Dashboard State */
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Section header */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-foreground">Dashboard</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    Analyzing <span className="text-foreground font-medium">{currentFilename}</span> — {data.length} records
                  </p>
                </div>
              </div>

              {/* Stats */}
              <StatsCards stats={stats} />

              {/* Main content grid */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Charts + Table */}
                <div className="lg:col-span-3 space-y-8">
                  <Charts data={data} stats={stats} />
                  <DataTable data={data} />
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <CsvUpload onDataLoaded={handleDataLoaded} />
                  <HistoryPanel
                    history={history}
                    onSelect={handleSelectHistory}
                    onDelete={handleDeleteHistory}
                    activeId={activeHistoryId}
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};

export default Index;
