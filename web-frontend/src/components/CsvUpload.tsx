import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import { Upload, FileSpreadsheet, AlertCircle, CloudUpload } from "lucide-react";
import Papa from "papaparse";
import type { EquipmentRow } from "@/lib/equipment";

interface CsvUploadProps {
  onDataLoaded: (data: EquipmentRow[], filename: string) => void;
}

const REQUIRED_COLUMNS = ["equipment_name", "type", "flowrate", "pressure", "temperature"];

function normalizeHeader(h: string): string {
  return h.trim().toLowerCase().replace(/[\s-]+/g, "_");
}

export default function CsvUpload({ onDataLoaded }: CsvUploadProps) {
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const processFile = useCallback(
    (file: File) => {
      setError(null);
      setFileName(file.name);

      Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete(results) {
          if (!results.data.length) {
            setError("CSV file is empty.");
            return;
          }
          const rawHeaders = Object.keys(results.data[0] as Record<string, unknown>);
          const headerMap: Record<string, string> = {};
          rawHeaders.forEach(h => {
            headerMap[normalizeHeader(h)] = h;
          });

          const missing = REQUIRED_COLUMNS.filter(c => !headerMap[c]);
          if (missing.length) {
            setError(`Missing columns: ${missing.join(", ")}`);
            return;
          }

          const rows: EquipmentRow[] = (results.data as Record<string, string>[]).map(row => ({
            equipment_name: row[headerMap["equipment_name"]] || "",
            type: row[headerMap["type"]] || "",
            flowrate: parseFloat(row[headerMap["flowrate"]]) || 0,
            pressure: parseFloat(row[headerMap["pressure"]]) || 0,
            temperature: parseFloat(row[headerMap["temperature"]]) || 0,
          }));

          onDataLoaded(rows, file.name);
        },
        error() {
          setError("Failed to parse CSV file.");
        },
      });
    },
    [onDataLoaded]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file && file.name.endsWith(".csv")) processFile(file);
      else setError("Please upload a .csv file.");
    },
    [processFile]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) processFile(file);
    },
    [processFile]
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <label
        className={`upload-zone flex flex-col items-center justify-center gap-5 p-10 cursor-pointer ${
          dragOver ? "drag-over" : ""
        }`}
        onDragOver={e => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept=".csv"
          onChange={handleFileInput}
          className="hidden"
        />

        <motion.div
          animate={dragOver ? { scale: 1.08, rotate: 3 } : { scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="h-14 w-14 rounded-2xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, hsl(160 84% 44% / 0.12), hsl(210 78% 56% / 0.08))' }}
        >
          <CloudUpload className="h-7 w-7 text-primary" />
        </motion.div>

        <div className="text-center">
          <p className="text-foreground font-semibold text-base">
            Drop your CSV file here
          </p>
          <p className="text-muted-foreground text-sm mt-1.5 leading-relaxed">
            or click to browse
          </p>
          <p className="text-muted-foreground/60 text-xs mt-2">
            Requires: Equipment Name, Type, Flowrate, Pressure, Temperature
          </p>
        </div>

        {fileName && !error && (
          <div className="flex items-center gap-2 text-primary text-sm badge-type">
            <FileSpreadsheet className="h-3.5 w-3.5" />
            <span>{fileName}</span>
          </div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 text-destructive text-sm bg-destructive/10 px-3 py-2 rounded-lg border border-destructive/15"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </motion.div>
        )}
      </label>
    </motion.div>
  );
}
