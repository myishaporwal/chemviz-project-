import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import type { EquipmentRow, SummaryStats } from "@/lib/equipment";

export function generatePdfReport(data: EquipmentRow[], stats: SummaryStats, filename: string) {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(20);
  doc.setTextColor(0, 180, 160);
  doc.text("ChemViz Report", 14, 22);

  doc.setFontSize(10);
  doc.setTextColor(120, 120, 120);
  doc.text(`File: ${filename} • Generated: ${new Date().toLocaleString()}`, 14, 30);

  // Summary
  doc.setFontSize(14);
  doc.setTextColor(40, 40, 40);
  doc.text("Summary Statistics", 14, 44);

  autoTable(doc, {
    startY: 48,
    head: [["Metric", "Value"]],
    body: [
      ["Total Equipment", stats.totalEquipment.toString()],
      ["Avg Flowrate", stats.avgFlowrate.toFixed(2)],
      ["Avg Pressure", stats.avgPressure.toFixed(2)],
      ["Avg Temperature", stats.avgTemperature.toFixed(2) + "°"],
      ["Flowrate Range", `${stats.minFlowrate.toFixed(1)} – ${stats.maxFlowrate.toFixed(1)}`],
      ["Pressure Range", `${stats.minPressure.toFixed(1)} – ${stats.maxPressure.toFixed(1)}`],
      ["Temperature Range", `${stats.minTemperature.toFixed(1)}° – ${stats.maxTemperature.toFixed(1)}°`],
    ],
    theme: "grid",
    headStyles: { fillColor: [0, 160, 140] },
  });

  // Type distribution
  const afterSummary = (doc as any).lastAutoTable.finalY + 12;
  doc.setFontSize(14);
  doc.text("Equipment Type Distribution", 14, afterSummary);

  autoTable(doc, {
    startY: afterSummary + 4,
    head: [["Type", "Count", "Percentage"]],
    body: Object.entries(stats.typeDistribution).map(([type, count]) => [
      type,
      count.toString(),
      ((count / stats.totalEquipment) * 100).toFixed(1) + "%",
    ]),
    theme: "grid",
    headStyles: { fillColor: [0, 160, 140] },
  });

  // Data table
  const afterDist = (doc as any).lastAutoTable.finalY + 12;
  doc.setFontSize(14);
  doc.text("Equipment Data", 14, afterDist);

  autoTable(doc, {
    startY: afterDist + 4,
    head: [["Equipment", "Type", "Flowrate", "Pressure", "Temperature"]],
    body: data.map(r => [
      r.equipment_name,
      r.type,
      r.flowrate.toFixed(1),
      r.pressure.toFixed(1),
      r.temperature.toFixed(1) + "°",
    ]),
    theme: "grid",
    headStyles: { fillColor: [0, 160, 140] },
    styles: { fontSize: 8 },
  });

  doc.save(`chemviz-report-${Date.now()}.pdf`);
}
